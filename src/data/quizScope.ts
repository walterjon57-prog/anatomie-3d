import type { AnatomyStructure } from '../types/anatomy'
import type { Difficulty, QuizScope } from '../types/quiz'
import { filterByDifficulty } from './difficulty'
import { quizStructures, structures } from './structures'

export const SCOPE_LABELS: Record<QuizScope, { name: string; hint: string }> = {
  body: { name: 'Körper', hint: 'Knochen, Organe und Gefäße' },
  muscles: { name: 'Oberflächliche Muskeln', hint: 'nur die äußere Muskelschicht, ohne Skelett und Organe' },
  muscles_deep: { name: 'Tiefe Muskeln', hint: 'nur die tiefe Muskelschicht, ohne Skelett und Organe' },
}

/** Strukturen, die in einem Quiz dieses Bereichs vorkommen und in der Szene sichtbar sind. */
export function getQuizStructures(scope: QuizScope, level: Difficulty = 3): AnatomyStructure[] {
  if (scope === 'muscles') return structures.filter((s) => s.system === 'Muskelsystem' && s.muscleLayer !== 'deep')
  if (scope === 'muscles_deep') return structures.filter((s) => s.system === 'Muskelsystem' && s.muscleLayer === 'deep')
  return filterByDifficulty(quizStructures, level)
}
