import type { AnatomyStructure } from '../types/anatomy'
import type { AnswerRecord } from '../types/progress'

/** Wiederholungsintervalle in Tagen (Leitner-artig): je Serie richtiger Antworten ein Schritt weiter. */
export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30]

const DAY_MS = 24 * 60 * 60 * 1000

export function localDateKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

export interface ReviewItem {
  id: string
  name: string
  /** Fälligkeitszeitpunkt (ms). */
  dueAt: number
  /** Aktuelle Serie richtiger Antworten in Folge (bestimmt das Intervall). */
  box: number
}

/**
 * Berechnet je geübter Struktur, wann sie wieder fällig ist.
 * Richtig → Intervall wächst (1, 3, 7, 14, 30 Tage); falsch → zurück auf 1 Tag.
 * Fällig ist, wer seit der letzten Antwort mindestens das Intervall erreicht hat.
 */
export function computeReviewSchedule(
  records: AnswerRecord[],
  structures: AnatomyStructure[],
): ReviewItem[] {
  const names = new Map(structures.map((s) => [s.id, s.name]))
  const state = new Map<string, { box: number; last: number }>()
  const sorted = [...records].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  for (const r of sorted) {
    if (!names.has(r.structureId)) continue
    const s = state.get(r.structureId) ?? { box: 0, last: 0 }
    s.box = r.correct ? Math.min(s.box + 1, REVIEW_INTERVALS_DAYS.length) : 0
    s.last = new Date(r.createdAt).getTime()
    state.set(r.structureId, s)
  }
  return [...state].map(([id, s]) => ({
    id,
    name: names.get(id) ?? id,
    box: s.box,
    dueAt: s.last + REVIEW_INTERVALS_DAYS[Math.max(0, s.box - 1)] * DAY_MS,
  }))
}

/** Heute oder früher fällige Strukturen, am längsten überfällige zuerst. */
export function getDueItems(schedule: ReviewItem[], now: number = Date.now()): ReviewItem[] {
  return schedule.filter((i) => i.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt)
}

/** Quiz-Gewichte: fällige Strukturen sehr wahrscheinlich, alle anderen kaum. */
export function computeDueWeights(
  schedule: ReviewItem[],
  structures: AnatomyStructure[],
  now: number = Date.now(),
): Map<string, number> {
  const due = new Set(getDueItems(schedule, now).map((i) => i.id))
  return new Map(structures.map((s) => [s.id, due.has(s.id) ? 10 : 0.05]))
}

/**
 * Lernstreak: aufeinanderfolgende Tage mit mindestens einer Antwort.
 * Zählt auch, wenn heute noch nichts geübt wurde, aber gestern (Streak läuft noch).
 */
export function computeStreak(records: AnswerRecord[], now: Date = new Date()): { current: number; best: number; doneToday: boolean } {
  const days = new Set(records.map((r) => localDateKey(new Date(r.createdAt))))
  const doneToday = days.has(localDateKey(now))

  const cursor = new Date(now)
  if (!doneToday) cursor.setDate(cursor.getDate() - 1)
  let current = 0
  while (days.has(localDateKey(cursor))) {
    current += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  let best = 0
  let run = 0
  let prev: Date | null = null
  for (const key of [...days].sort()) {
    const d = new Date(`${key}T12:00:00`)
    run = prev && Math.round((d.getTime() - prev.getTime()) / DAY_MS) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = d
  }
  return { current, best, doneToday }
}

/** Anzahl der heute beantworteten Fragen. */
export function countToday(records: AnswerRecord[], now: Date = new Date()): number {
  const key = localDateKey(now)
  return records.filter((r) => localDateKey(new Date(r.createdAt)) === key).length
}

const GOAL_KEY = 'anatomie3d.dailyGoal'
export const DAILY_GOAL_OPTIONS = [5, 10, 20, 30]

export function loadDailyGoal(): number {
  try {
    const v = Number(localStorage.getItem(GOAL_KEY))
    return DAILY_GOAL_OPTIONS.includes(v) ? v : 10
  } catch {
    return 10
  }
}

export function saveDailyGoal(goal: number): void {
  try {
    localStorage.setItem(GOAL_KEY, String(goal))
  } catch {
    // Speicher nicht verfügbar → Ziel gilt nur für diese Sitzung.
  }
}
