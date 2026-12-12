/**
 * Sichtbare Strukturen im Erkunden-Modus. Ist die Auto-Einzelansicht aktiv und eine Struktur
 * ausgewählt, ist nur diese sichtbar (auch wenn sie sonst ausgeblendet wäre); die eigentliche
 * Sichtbarkeits-Einstellung (`hiddenIds`) bleibt unverändert und gilt wieder, sobald die Auswahl endet.
 */
export function visibleForSelection<T extends { id: string }>(
  all: readonly T[],
  hiddenIds: ReadonlySet<string>,
  selectedId: string | null,
  autoIsolate: boolean,
): T[] {
  if (autoIsolate && selectedId !== null) {
    const selected = all.find((s) => s.id === selectedId)
    if (selected) return [selected]
  }
  return all.filter((s) => !hiddenIds.has(s.id))
}

/** true, wenn die Auto-Einzelansicht gerade wirkt (aktiv und eine Struktur ausgewählt). */
export function isAutoIsolating(autoIsolate: boolean, selectedId: string | null): boolean {
  return autoIsolate && selectedId !== null
}
