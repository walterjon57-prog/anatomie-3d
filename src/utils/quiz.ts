import type { AnatomyStructure, PartHighlight } from '../types/anatomy'
import type { QuestionKind, QuizAnswer, QuizQuestion } from '../types/quiz'

type Rng = () => number

/** Fisher-Yates-Mischen, liefert ein neues Array. */
export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function hasConsecutiveRepeats(list: readonly { targetId: string }[]): boolean {
  return list.some((q, i) => i > 0 && q.targetId === list[i - 1].targetId)
}

/**
 * Mischt so, dass nicht zweimal hintereinander dieselbe Struktur gefragt wird.
 * Bei kleinen Listen genügt erneutes Mischen; nach 50 Versuchen wird das letzte Ergebnis genommen.
 */
function shuffleWithoutRepeats<T extends { targetId: string }>(items: readonly T[], rng: Rng): T[] {
  let result = shuffle(items, rng)
  for (let attempt = 0; attempt < 50 && hasConsecutiveRepeats(result); attempt++) {
    result = shuffle(items, rng)
  }
  return result
}

interface QuizOptions {
  /** Maximale Anzahl Fragen. */
  length?: number
  /** Antwortmöglichkeiten bei `identify` (inkl. richtiger Antwort). */
  optionCount?: number
  /** Gewichte pro Struktur-ID (größer = wahrscheinlicher gefragt); fehlende IDs zählen 1. */
  weights?: ReadonlyMap<string, number>
  rng?: Rng
}

/** Wählt `count` Einträge gewichtet ohne Zurücklegen (Efraimidis-Spirakis). */
function pickWeighted<T extends { targetId: string }>(
  items: readonly T[],
  count: number,
  weights: ReadonlyMap<string, number>,
  rng: Rng,
): T[] {
  return items
    .map((item) => {
      const w = Math.max(weights.get(item.targetId) ?? 1, 1e-6)
      return { item, key: Math.pow(rng(), 1 / w) }
    })
    .sort((a, b) => b.key - a.key)
    .slice(0, count)
    .map((x) => x.item)
}

/** Erzeugt ein gemischtes Quiz: pro Struktur je eine Frage jedes Typs, optional nach Gewichten. */
export function createQuiz(
  structures: readonly AnatomyStructure[],
  { length = 10, optionCount = 4, weights, rng = Math.random }: QuizOptions = {},
): QuizQuestion[] {
  const kinds: QuestionKind[] = ['locate', 'identify']
  const pool = structures.flatMap((s) => kinds.map((kind) => ({ kind, targetId: s.id })))
  const chosen = weights ? pickWeighted(pool, length, weights, rng) : pool

  return shuffleWithoutRepeats(chosen, rng)
    .slice(0, length)
    .map((q, i) => ({
      id: `frage-${i + 1}`,
      ...q,
      options:
        q.kind === 'identify'
          ? shuffle(
              [
                q.targetId,
                ...shuffle(
                  structures.filter((s) => s.id !== q.targetId),
                  rng,
                )
                  .slice(0, optionCount - 1)
                  .map((s) => s.id),
              ],
              rng,
            )
          : [],
    }))
}

/**
 * Welche Strukturen in der aktuellen Quizfrage wie hervorgehoben werden.
 * - `identify` offen: gesuchte Struktur markieren, Rest abblenden.
 * - `locate` offen: nichts verraten.
 * - beantwortet: gesuchte Struktur grün, fälschlich gewählte rot – so sieht man auch,
 *   wo die verwechselte Struktur tatsächlich liegt.
 */
export function getQuizHighlights(
  question: QuizQuestion | null,
  answer: QuizAnswer | null,
): { highlights: Map<string, PartHighlight>; dimOthers: boolean } {
  const highlights = new Map<string, PartHighlight>()
  if (!question) return { highlights, dimOthers: false }

  if (!answer) {
    if (question.kind === 'identify') highlights.set(question.targetId, 'selected')
    return { highlights, dimOthers: question.kind === 'identify' }
  }

  highlights.set(question.targetId, 'correct')
  if (!answer.correct) highlights.set(answer.chosenId, 'wrong')
  return { highlights, dimOthers: true }
}
