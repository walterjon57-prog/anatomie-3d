import { describe, expect, it } from 'vitest'
import type { Difficulty } from '../types/quiz'
import { createQuiz } from '../utils/quiz'
import { filterByDifficulty } from './difficulty'
import { getQuizStructures } from './quizScope'
import { quizStructures, structures } from './structures'

/** Plausibilitätsprüfungen der Inhaltsdaten – fängt Tippfehler beim Ergänzen neuer Strukturen ab. */
describe('Strukturdaten', () => {
  it('hat eindeutige IDs', () => {
    const ids = structures.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('hat zu jeder Struktur Name, lateinischen Namen und Beschreibung', () => {
    for (const s of structures) {
      expect(s.name.trim(), s.id).not.toBe('')
      expect(s.latinName.trim(), s.id).not.toBe('')
      expect(s.description.trim(), s.id).not.toBe('')
    }
  })

  it('nimmt reine Erkunden-Strukturen nicht ins Körper-Quiz', () => {
    expect(quizStructures.some((s) => s.exploreOnly)).toBe(false)
  })
})

describe('Quiz-Bereiche und Schwierigkeit', () => {
  const levels: Difficulty[] = [1, 2, 3]

  it('enthält jede Stufe die leichteren', () => {
    const [l1, l2, l3] = levels.map((l) => new Set(filterByDifficulty(quizStructures, l).map((s) => s.id)))
    for (const id of l1) expect(l2.has(id)).toBe(true)
    for (const id of l2) expect(l3.has(id)).toBe(true)
    expect(l3.size).toBe(quizStructures.length)
  })

  it('hat auf jeder Stufe genug Strukturen für 4 Antwortoptionen', () => {
    for (const level of levels) expect(getQuizStructures('body', level).length).toBeGreaterThanOrEqual(4)
    expect(getQuizStructures('muscles').length).toBeGreaterThanOrEqual(4)
  })

  it('enthält im Muskel-Quiz nur Muskeln', () => {
    expect(getQuizStructures('muscles').every((s) => s.system === 'Muskelsystem')).toBe(true)
  })

  it('erzeugt für jeden Bereich ein Quiz, dessen Optionen im Bereich liegen', () => {
    const scopes = [...levels.map((l) => getQuizStructures('body', l)), getQuizStructures('muscles')]
    for (const pool of scopes) {
      const allowed = new Set(pool.map((s) => s.id))
      const quiz = createQuiz(pool)
      expect(quiz).toHaveLength(10)
      for (const q of quiz) {
        expect(allowed.has(q.targetId)).toBe(true)
        for (const o of q.options) expect(allowed.has(o)).toBe(true)
      }
    }
  })
})
