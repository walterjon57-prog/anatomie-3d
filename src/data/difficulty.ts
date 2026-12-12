import type { Difficulty } from '../types/quiz'
import type { AnatomyStructure } from '../types/anatomy'

/** Namen der Stufen für die Oberfläche. Jede Stufe enthält die leichteren mit. */
export const DIFFICULTY_LABELS: Record<Difficulty, { name: string; hint: string }> = {
  1: { name: 'Einsteiger', hint: 'große, bekannte Strukturen' },
  2: { name: 'Fortgeschritten', hint: 'dazu Organe, Muskeln und Gefäße' },
  3: { name: 'Experte', hint: 'alles, auch Hand- und Fußknochen' },
}

/** Schwierigkeit pro Struktur-ID; nicht aufgeführte Strukturen zählen als Stufe 2. */
const LEVEL_BY_ID: Record<string, Difficulty> = {
  // Stufe 1: große, jedem bekannte Strukturen
  cranium: 1, columna: 1, cor: 1, pulmo: 1, pelvis: 1, costae: 1, femur: 1, humerus: 1,
  hepar: 1, cerebrum: 1, gaster: 1,
  // Stufe 3: kleine oder schwer zu unterscheidende Strukturen
  carpi_manus: 3, metacarpi: 3, phalanges_manus: 3, tarsi: 3, metatarsi: 3, phalanges_pedis: 3,
  clavicula: 3, scapula: 3, radius: 3, ulna: 3, fibula: 3, oesophagus: 3, diaphragma: 3,
  arteriae_coronariae: 3, arteria_subclavia: 3, arteriae_brachii: 3, arteriae_iliacae: 3, arteriae_membri_inferioris: 3,
  venae_iliacae: 3, venae_colli: 3, vena_azygos: 3, truncus_encephali: 3, cartilagines_costales: 3,
  retinaculum_flexorum: 3, ligamentum_plantare_longum: 3,
}

export function getDifficulty(id: string): Difficulty {
  return LEVEL_BY_ID[id] ?? 2
}

/** Strukturen bis einschließlich der gewählten Stufe. */
export function filterByDifficulty(structures: readonly AnatomyStructure[], level: Difficulty): AnatomyStructure[] {
  return structures.filter((s) => getDifficulty(s.id) <= level)
}
