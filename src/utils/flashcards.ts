import { shuffle } from './quiz'

/** Wie viele Karten nach einer nicht gewussten Karte erst wieder kommen. */
export const REPEAT_GAP = 3

/** Lernstand einer Karteikarten-Runde. Die vorderste Karte der Warteschlange ist die aktuelle. */
export interface FlashcardSession {
  /** Struktur-IDs, noch nicht gewusst; vorn = aktuell. */
  queue: readonly string[]
  /** Anzahl der Karten zu Beginn. */
  total: number
  /** Karten, die gewusst wurden (jede höchstens einmal). */
  known: number
  /** Wie oft „Nochmal“ gewählt wurde. */
  repeats: number
}

export function createSession(ids: readonly string[], rng: () => number = Math.random): FlashcardSession {
  const unique = [...new Set(ids)]
  return { queue: shuffle(unique, rng), total: unique.length, known: 0, repeats: 0 }
}

export function currentCard(session: FlashcardSession): string | null {
  return session.queue[0] ?? null
}

export function isFinished(session: FlashcardSession): boolean {
  return session.queue.length === 0
}

/**
 * Bewertet die aktuelle Karte. Gewusst → die Karte fällt aus der Runde;
 * nicht gewusst → sie kommt nach `REPEAT_GAP` weiteren Karten (bzw. ans Ende) wieder.
 */
export function rateCurrent(session: FlashcardSession, knew: boolean): FlashcardSession {
  const [head, ...rest] = session.queue
  if (head === undefined) return session
  if (knew) return { ...session, queue: rest, known: session.known + 1 }
  const at = Math.min(REPEAT_GAP, rest.length)
  return { ...session, queue: [...rest.slice(0, at), head, ...rest.slice(at)], repeats: session.repeats + 1 }
}
