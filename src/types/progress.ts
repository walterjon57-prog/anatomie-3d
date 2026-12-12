import type { QuestionKind } from './quiz'

/** Eine gespeicherte Quiz-Antwort (Zeile aus `quiz_answers`). */
export interface AnswerRecord {
  structureId: string
  kind: QuestionKind
  correct: boolean
  /** ISO-Zeitstempel. */
  createdAt: string
}

export interface Tally {
  total: number
  correct: number
}

export interface StructureStat extends Tally {
  id: string
  name: string
  system: string
}

export interface ProgressStats extends Tally {
  byKind: Record<QuestionKind, Tally>
  bySystem: { system: string; total: number; correct: number; structureCount: number; practiced: number }[]
  /** Strukturen mit den meisten Fehlern, schwächste zuerst. */
  weakest: StructureStat[]
  /** Anzahl geübter Strukturen / Strukturen insgesamt. */
  practiced: number
  structureCount: number
  /** Antworten der letzten 7 Tage (älteste zuerst), Schlüssel = lokales Datum YYYY-MM-DD. */
  lastDays: { date: string; total: number; correct: number }[]
}
