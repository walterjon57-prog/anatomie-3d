import { describe, expect, it } from 'vitest'
import { answerAt, localNoon, makeStructure } from '../test/fixtures'
import {
  computeDueWeights,
  computeReviewSchedule,
  computeStreak,
  countToday,
  getDueItems,
  REVIEW_INTERVALS_DAYS,
} from './learning'

const DAY_MS = 24 * 60 * 60 * 1000
const structures = ['cor', 'femur', 'pelvis'].map((id) => makeStructure(id))
const t0 = localNoon(2026, 11, 1)
const after = (days: number) => new Date(t0.getTime() + days * DAY_MS)

describe('computeReviewSchedule', () => {
  it('verlängert das Intervall mit jeder richtigen Antwort in Folge', () => {
    const records = [answerAt('cor', true, t0), answerAt('cor', true, after(1)), answerAt('cor', true, after(4))]
    const [item] = computeReviewSchedule(records, structures)
    expect(item.box).toBe(3)
    expect(item.dueAt).toBe(after(4).getTime() + REVIEW_INTERVALS_DAYS[2] * DAY_MS)
  })

  it('setzt bei einem Fehler auf 1 Tag zurück', () => {
    const records = [answerAt('cor', true, t0), answerAt('cor', true, after(1)), answerAt('cor', false, after(2))]
    const [item] = computeReviewSchedule(records, structures)
    expect(item.box).toBe(0)
    expect(item.dueAt).toBe(after(3).getTime())
  })

  it('wertet unabhängig von der Reihenfolge der Eingabe chronologisch aus', () => {
    const records = [answerAt('cor', true, after(1)), answerAt('cor', false, t0)]
    const [item] = computeReviewSchedule(records, structures)
    expect(item.box).toBe(1)
  })

  it('deckelt das Intervall bei 30 Tagen', () => {
    const records = Array.from({ length: 8 }, (_, i) => answerAt('cor', true, after(i)))
    const [item] = computeReviewSchedule(records, structures)
    expect(item.box).toBe(REVIEW_INTERVALS_DAYS.length)
    expect(item.dueAt).toBe(after(7).getTime() + 30 * DAY_MS)
  })

  it('übergeht unbekannte Strukturen', () => {
    expect(computeReviewSchedule([answerAt('gibt_es_nicht', true, t0)], structures)).toEqual([])
  })
})

describe('getDueItems / computeDueWeights', () => {
  const schedule = computeReviewSchedule(
    [answerAt('cor', false, t0), answerAt('femur', true, t0), answerAt('femur', true, after(1))],
    structures,
  )
  // cor fällig ab t0 + 1, femur ab t0 + 1 + 3 = t0 + 4
  const now = after(2).getTime()

  it('liefert nur fällige Strukturen, älteste zuerst', () => {
    expect(getDueItems(schedule, now).map((i) => i.id)).toEqual(['cor'])
    expect(getDueItems(schedule, after(5).getTime()).map((i) => i.id)).toEqual(['cor', 'femur'])
  })

  it('gewichtet fällige Strukturen hoch und alle anderen niedrig', () => {
    const weights = computeDueWeights(schedule, structures, now)
    expect(weights.get('cor')).toBe(10)
    expect(weights.get('femur')).toBe(0.05)
    expect(weights.get('pelvis')).toBe(0.05) // nie geübt → nicht fällig
  })
})

describe('computeStreak', () => {
  const today = localNoon(2026, 11, 12)
  const onDay = (d: number) => answerAt('cor', true, localNoon(2026, 11, d))

  it('ist ohne Antworten 0', () => {
    expect(computeStreak([], today)).toEqual({ current: 0, best: 0, doneToday: false })
  })

  it('zählt aufeinanderfolgende Tage bis heute', () => {
    expect(computeStreak([onDay(10), onDay(11), onDay(12)], today)).toEqual({ current: 3, best: 3, doneToday: true })
  })

  it('läuft weiter, wenn heute noch nicht, aber gestern geübt wurde', () => {
    expect(computeStreak([onDay(10), onDay(11)], today)).toEqual({ current: 2, best: 2, doneToday: false })
  })

  it('reißt nach einem ausgelassenen Tag ab, merkt sich aber die beste Serie', () => {
    const records = [onDay(1), onDay(2), onDay(3), onDay(4), onDay(10)]
    expect(computeStreak(records, today)).toEqual({ current: 0, best: 4, doneToday: false })
  })

  it('zählt mehrere Antworten an einem Tag nur einmal', () => {
    expect(computeStreak([onDay(12), onDay(12), onDay(12)], today).current).toBe(1)
  })

  it('zählt über einen Monatswechsel', () => {
    const records = [answerAt('cor', true, localNoon(2026, 10, 30)), onDay(1)]
    expect(computeStreak(records, localNoon(2026, 11, 1)).current).toBe(2)
  })
})

describe('countToday', () => {
  it('zählt nur Antworten vom heutigen lokalen Tag', () => {
    const today = localNoon(2026, 11, 12)
    const records = [
      answerAt('cor', true, new Date(2026, 11, 12, 0, 5)),
      answerAt('cor', false, new Date(2026, 11, 12, 23, 55)),
      answerAt('cor', true, new Date(2026, 11, 11, 23, 55)),
    ]
    expect(countToday(records, today)).toBe(2)
  })
})
