import { describe, expect, it } from 'vitest'
import type { Difficulty } from '../types/quiz'
import { createQuiz } from '../utils/quiz'
import { filterByDifficulty } from './difficulty'
import { getPathStructures, learningPaths } from './learningPaths'
import { muscleAttachments } from './muscleAttachments'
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

describe('Muskelschichten', () => {
  const muscles = structures.filter((s) => s.system === 'Muskelsystem')

  it('ordnet jeden Muskel genau einer Schicht zu', () => {
    for (const m of muscles) expect(['superficial', 'deep'], m.id).toContain(m.muscleLayer)
  })

  it('verwendet Schichten nur bei Muskeln', () => {
    expect(structures.filter((s) => s.system !== 'Muskelsystem' && s.muscleLayer)).toEqual([])
  })

  it('hat in beiden Schichten genug Muskeln', () => {
    for (const layer of ['superficial', 'deep'] as const) {
      expect(muscles.filter((m) => m.muscleLayer === layer).length).toBeGreaterThanOrEqual(10)
    }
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

  it('trennt Muskel-Quiz in oberflächliche und tiefe Schicht ohne Überschneidung', () => {
    const superficial = getQuizStructures('muscles')
    const deep = getQuizStructures('muscles_deep')
    expect(deep.length).toBeGreaterThanOrEqual(4)
    expect(deep.every((s) => s.muscleLayer === 'deep')).toBe(true)
    expect(superficial.every((s) => s.muscleLayer === 'superficial')).toBe(true)
    const ids = new Set(superficial.map((s) => s.id))
    expect(deep.some((s) => ids.has(s.id))).toBe(false)
  })

  it('erzeugt für jeden Bereich ein Quiz, dessen Optionen im Bereich liegen', () => {
    const scopes = [
      ...levels.map((l) => getQuizStructures('body', l)),
      getQuizStructures('muscles'),
      getQuizStructures('muscles_deep'),
    ]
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

describe('Lernpfade', () => {
  it('hat eindeutige IDs und genug Schritte', () => {
    expect(new Set(learningPaths.map((p) => p.id)).size).toBe(learningPaths.length)
    for (const p of learningPaths) expect(p.steps.length, p.id).toBeGreaterThanOrEqual(4)
  })

  it('verweist nur auf vorhandene Strukturen, jede höchstens einmal je Pfad', () => {
    const known = new Set(structures.map((s) => s.id))
    for (const p of learningPaths) {
      const ids = p.steps.map((s) => s.structureId)
      for (const id of ids) expect(known.has(id), `${p.id}: ${id}`).toBe(true)
      expect(new Set(ids).size, p.id).toBe(ids.length)
      for (const step of p.steps) expect(step.text.trim(), `${p.id}: ${step.structureId}`).not.toBe('')
    }
  })

  it('liefert für jeden Pfad alle Strukturen der Szene', () => {
    for (const p of learningPaths) expect(getPathStructures(p)).toHaveLength(p.steps.length)
  })
})

describe('Ursprung und Ansatz', () => {
  const byId = new Map(structures.map((s) => [s.id, s]))

  it('gehört nur zu vorhandenen Muskeln', () => {
    for (const id of Object.keys(muscleAttachments)) expect(byId.get(id)?.system, id).toBe('Muskelsystem')
  })

  it('verweist nur auf vorhandene Knochen und hat Bezeichnungen', () => {
    for (const [id, att] of Object.entries(muscleAttachments)) {
      expect(att.origin.length, `${id}: Ursprung`).toBeGreaterThan(0)
      expect(att.insertion.length, `${id}: Ansatz`).toBeGreaterThan(0)
      for (const site of [...att.origin, ...att.insertion]) {
        expect(site.label.trim(), id).not.toBe('')
        if (site.boneId) {
          expect(byId.get(site.boneId)?.system, `${id}: ${site.boneId}`).toBe('Skelettsystem')
          expect(site.point, `${id}: ${site.boneId} braucht eine Position`).toBeDefined()
        }
        if (site.radius !== undefined) expect(site.radius, id).toBeGreaterThan(0)
      }
    }
  })
})
