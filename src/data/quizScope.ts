import type { AnatomyStructure } from '../types/anatomy'
import type { Difficulty, QuizScope } from '../types/quiz'
import { filterByDifficulty } from './difficulty'
import { quizStructures, structures } from './structures'

export const SCOPE_LABELS: Record<QuizScope, { name: string; hint: string }> = {
  body: { name: 'Körper', hint: 'Knochen, Organe und Gefäße' },
  muscles: { name: 'Muskeln', hint: 'alle Muskeln, ohne Skelett und Organe' },
}

/** Strukturen, die in einem Quiz dieses Bereichs vorkommen und in der Szene sichtbar sind. */
export function getQuizStructures(scope: QuizScope, level: Difficulty = 3): AnatomyStructure[] {
  if (scope === 'muscles') return structures.filter((s) => s.system === 'Muskelsystem')
  return filterByDifficulty(quizStructures, level)
}
