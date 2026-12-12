import type { AnatomyStructure } from '../types/anatomy'

/** Für die Suche vereinheitlichen: Kleinschreibung, ohne Akzente, ß → ss. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss')
    .trim()
}

/**
 * Filtert Strukturen nach deutschem Namen, lateinischem Namen und System.
 * Alle Suchwörter müssen vorkommen (z. B. „herz system“).
 */
export function searchStructures(structures: AnatomyStructure[], query: string): AnatomyStructure[] {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return structures
  return structures.filter((s) => {
    const haystack = normalizeText(`${s.name} ${s.latinName} ${s.system}`)
    return terms.every((t) => haystack.includes(t))
  })
}
