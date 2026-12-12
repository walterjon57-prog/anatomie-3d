import type { AnatomyStructure, AnatomySystem } from '../types/anatomy'
import type { AnswerRecord } from '../types/progress'
import type { QuestionKind } from '../types/quiz'

/** Minimale Struktur für Tests; nur die Felder, die die Hilfsfunktionen lesen, sind relevant. */
export function makeStructure(
  id: string,
  overrides: Partial<AnatomyStructure> & { system?: AnatomySystem } = {},
): AnatomyStructure {
  return {
    id,
    name: id,
    latinName: id,
    system: 'Skelettsystem',
    description: '',
    facts: [],
    color: '#ffffff',
    placeholderMeshes: [],
    ...overrides,
  }
}

/** Deterministischer Zufallsgenerator (mulberry32), damit Tests reproduzierbar sind. */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Antwort zu einem lokalen Zeitpunkt (Monat 0-basiert wie bei `Date`). */
export function answerAt(
  structureId: string,
  correct: boolean,
  date: Date,
  kind: QuestionKind = 'locate',
): AnswerRecord {
  return { structureId, kind, correct, createdAt: date.toISOString() }
}

/** Lokales Datum, 12 Uhr – unabhängig von Zeitzone und Sommerzeit am selben Kalendertag. */
export function localNoon(year: number, month: number, day: number): Date {
  return new Date(year, month, day, 12, 0, 0)
}
