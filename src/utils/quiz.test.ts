import { describe, expect, it } from 'vitest'
import { makeStructure, seededRng } from '../test/fixtures'
import type { QuizAnswer, QuizQuestion } from '../types/quiz'
import { createQuiz, getQuizHighlights, shuffle } from './quiz'

const structures = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => makeStructure(id))
const ids = structures.map((s) => s.id)

describe('shuffle', () => {
  it('liefert eine Permutation und verändert die Eingabe nicht', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input, seededRng(1))
    expect(input).toEqual([1, 2, 3, 4, 5])
    expect([...result].sort()).toEqual(input)
  })

  it('ist mit gleichem Seed reproduzierbar', () => {
    expect(shuffle(ids, seededRng(42))).toEqual(shuffle(ids, seededRng(42)))
  })

  it('kommt mit leeren und einelementigen Listen zurecht', () => {
    expect(shuffle([], seededRng(1))).toEqual([])
    expect(shuffle(['x'], seededRng(1))).toEqual(['x'])
  })
})

describe('createQuiz', () => {
  it('begrenzt auf die gewünschte Länge und nummeriert die Fragen', () => {
    const quiz = createQuiz(structures, { length: 5, rng: seededRng(1) })
    expect(quiz).toHaveLength(5)
    expect(quiz.map((q) => q.id)).toEqual(['frage-1', 'frage-2', 'frage-3', 'frage-4', 'frage-5'])
  })

  it('stellt pro Struktur höchstens je eine Frage jedes Typs', () => {
    const quiz = createQuiz(structures, { length: 100, rng: seededRng(2) })
    expect(quiz).toHaveLength(structures.length * 2)
    const keys = quiz.map((q) => `${q.kind}:${q.targetId}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('fragt nicht zweimal hintereinander dieselbe Struktur', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const quiz = createQuiz(structures, { length: 12, rng: seededRng(seed) })
      quiz.forEach((q, i) => {
        if (i > 0) expect(q.targetId).not.toBe(quiz[i - 1].targetId)
      })
    }
  })

  it('erzeugt gültige Antwortoptionen bei „Was ist das?“', () => {
    const quiz = createQuiz(structures, { length: 100, optionCount: 4, rng: seededRng(3) })
    for (const q of quiz) {
      if (q.kind === 'locate') {
        expect(q.options).toEqual([])
        continue
      }
      expect(q.options).toHaveLength(4)
      expect(q.options).toContain(q.targetId)
      expect(new Set(q.options).size).toBe(4)
      for (const o of q.options) expect(ids).toContain(o)
    }
  })

  it('nimmt bei zu wenigen Strukturen alle vorhandenen als Optionen', () => {
    const quiz = createQuiz(structures.slice(0, 2), { optionCount: 4, rng: seededRng(4) })
    for (const q of quiz.filter((q) => q.kind === 'identify')) {
      expect([...q.options].sort()).toEqual(['a', 'b'])
    }
  })

  it('liefert bei leerer Strukturliste ein leeres Quiz', () => {
    expect(createQuiz([], { rng: seededRng(1) })).toEqual([])
  })

  describe('mit Gewichten', () => {
    it('wählt bei extremer Gewichtung nur die stark gewichtete Struktur', () => {
      const weights = new Map(ids.map((id) => [id, id === 'c' ? 1000 : 0]))
      const quiz = createQuiz(structures, { length: 2, weights, rng: seededRng(5) })
      expect(quiz.map((q) => q.targetId)).toEqual(['c', 'c'])
      expect(new Set(quiz.map((q) => q.kind))).toEqual(new Set(['locate', 'identify']))
    })

    it('fragt höher gewichtete Strukturen häufiger', () => {
      const weights = new Map([['a', 5]]) // fehlende IDs zählen 1
      const counts = new Map<string, number>()
      const rng = seededRng(6)
      for (let run = 0; run < 400; run++) {
        for (const q of createQuiz(structures, { length: 3, weights, rng })) {
          counts.set(q.targetId, (counts.get(q.targetId) ?? 0) + 1)
        }
      }
      const others = ids.filter((id) => id !== 'a').map((id) => counts.get(id) ?? 0)
      expect(counts.get('a')).toBeGreaterThan(2 * Math.max(...others))
    })

    it('behält die Länge bei, auch wenn alle Gewichte gleich sind', () => {
      const weights = new Map(ids.map((id) => [id, 1]))
      expect(createQuiz(structures, { length: 7, weights, rng: seededRng(7) })).toHaveLength(7)
    })
  })
})

describe('getQuizHighlights', () => {
  const identify: QuizQuestion = { id: 'frage-1', kind: 'identify', targetId: 'a', options: ['a', 'b'] }
  const locate: QuizQuestion = { id: 'frage-2', kind: 'locate', targetId: 'b', options: [] }

  it('hebt ohne Frage nichts hervor', () => {
    const { highlights, dimOthers } = getQuizHighlights(null, null)
    expect(highlights.size).toBe(0)
    expect(dimOthers).toBe(false)
  })

  it('markiert bei offener „Was ist das?“-Frage die gesuchte Struktur', () => {
    const { highlights, dimOthers } = getQuizHighlights(identify, null)
    expect([...highlights]).toEqual([['a', 'selected']])
    expect(dimOthers).toBe(true)
  })

  it('verrät bei offener „Finde die Struktur“-Frage nichts', () => {
    const { highlights, dimOthers } = getQuizHighlights(locate, null)
    expect(highlights.size).toBe(0)
    expect(dimOthers).toBe(false)
  })

  it('zeigt bei richtiger Antwort nur Grün', () => {
    const answer: QuizAnswer = { questionId: 'frage-2', chosenId: 'b', correct: true }
    expect([...getQuizHighlights(locate, answer).highlights]).toEqual([['b', 'correct']])
  })

  it('zeigt bei falscher Antwort Grün für das Ziel und Rot für die Wahl', () => {
    const answer: QuizAnswer = { questionId: 'frage-2', chosenId: 'c', correct: false }
    const { highlights, dimOthers } = getQuizHighlights(locate, answer)
    expect(highlights.get('b')).toBe('correct')
    expect(highlights.get('c')).toBe('wrong')
    expect(dimOthers).toBe(true)
  })
})
