import { describe, expect, it } from 'vitest'
import { answerAt, localNoon, makeStructure } from '../test/fixtures'
import { computeProgressStats, computeStructureWeights } from './progress'

const structures = [
  makeStructure('cor', { system: 'Herz-Kreislauf-System' }),
  makeStructure('femur'),
  makeStructure('pelvis'),
  makeStructure('pulmo', { system: 'Atmungssystem' }),
]
const day = localNoon(2026, 11, 12)

describe('computeStructureWeights', () => {
  it('gewichtet nie geübte Strukturen mit 2', () => {
    const weights = computeStructureWeights([], structures)
    expect([...weights.values()]).toEqual([2, 2, 2, 2])
  })

  it('gewichtet nach Fehlerquote: sicher 0,3, immer falsch 4,3', () => {
    const records = [
      answerAt('cor', true, day),
      answerAt('cor', true, day),
      answerAt('femur', false, day),
      answerAt('pelvis', true, day),
      answerAt('pelvis', false, day),
    ]
    const weights = computeStructureWeights(records, structures)
    expect(weights.get('cor')).toBeCloseTo(0.3)
    expect(weights.get('femur')).toBeCloseTo(4.3)
    expect(weights.get('pelvis')).toBeCloseTo(2.3)
    expect(weights.get('pulmo')).toBe(2)
  })

  it('ignoriert Antworten zu unbekannten Strukturen', () => {
    const weights = computeStructureWeights([answerAt('gibt_es_nicht', false, day)], structures)
    expect(weights.has('gibt_es_nicht')).toBe(false)
    expect(weights.size).toBe(structures.length)
  })

  it('setzt schwache Strukturen über neue und neue über sichere', () => {
    const records = [answerAt('cor', true, day), answerAt('femur', false, day)]
    const w = computeStructureWeights(records, structures)
    expect(w.get('femur')!).toBeGreaterThan(w.get('pulmo')!)
    expect(w.get('pulmo')!).toBeGreaterThan(w.get('cor')!)
  })
})

describe('computeProgressStats', () => {
  const records = [
    answerAt('cor', true, day, 'locate'),
    answerAt('cor', false, day, 'identify'),
    answerAt('femur', false, day, 'locate'),
    answerAt('femur', false, localNoon(2026, 11, 10), 'identify'),
    answerAt('pelvis', true, localNoon(2026, 11, 11), 'locate'),
    answerAt('pelvis', false, localNoon(2026, 10, 1), 'locate'), // außerhalb der 7 Tage
  ]
  const stats = computeProgressStats(records, structures, day)

  it('zählt gesamt und nach Fragetyp', () => {
    expect(stats.total).toBe(6)
    expect(stats.correct).toBe(2)
    expect(stats.byKind.locate).toEqual({ total: 4, correct: 2 })
    expect(stats.byKind.identify).toEqual({ total: 2, correct: 0 })
  })

  it('zählt geübte Strukturen', () => {
    expect(stats.practiced).toBe(3)
    expect(stats.structureCount).toBe(4)
  })

  it('fasst nach System zusammen', () => {
    const skelett = stats.bySystem.find((s) => s.system === 'Skelettsystem')
    expect(skelett).toEqual({ system: 'Skelettsystem', total: 4, correct: 1, structureCount: 2, practiced: 2 })
    const atmung = stats.bySystem.find((s) => s.system === 'Atmungssystem')
    expect(atmung).toMatchObject({ total: 0, practiced: 0, structureCount: 1 })
  })

  it('sortiert die schwächsten Strukturen nach Trefferquote', () => {
    expect(stats.weakest.map((s) => s.id)).toEqual(['femur', 'cor', 'pelvis'])
  })

  it('liefert die letzten 7 Tage, älteste zuerst', () => {
    expect(stats.lastDays).toHaveLength(7)
    expect(stats.lastDays[0].date).toBe('2026-12-06')
    expect(stats.lastDays[6]).toEqual({ date: '2026-12-12', total: 3, correct: 1 })
    expect(stats.lastDays[5]).toEqual({ date: '2026-12-11', total: 1, correct: 1 })
    expect(stats.lastDays[4]).toEqual({ date: '2026-12-10', total: 1, correct: 0 })
  })
})
