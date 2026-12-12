import { useCallback, useMemo, useRef, useState } from 'react'
import { initiallyHiddenIds, structures } from '../data/structures'
import type { AnatomySystem, MuscleLayer } from '../types/anatomy'
import { isAutoIsolating, visibleForSelection } from '../utils/visibility'

/** Zentraler UI-Zustand: ausgewählte und ausgeblendete Strukturen. */
export function useAnatomyState() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hiddenIds, setHiddenIds] = useState<ReadonlySet<string>>(() => new Set(initiallyHiddenIds))

  // Auto-Einzelansicht: bei Auswahl ist nur die gewählte Struktur sichtbar (abgeleitet, ändert hiddenIds nicht).
  const [autoIsolate, setAutoIsolate] = useState(true)

  // Einzeln betrachten: ID der isolierten Struktur; der vorherige Sichtbarkeitszustand wird gemerkt.
  const [isolatedId, setIsolatedId] = useState<string | null>(null)
  const savedHidden = useRef<ReadonlySet<string> | null>(null)

  /** Isolierung beenden, ohne die Sichtbarkeit zurückzusetzen (bei anderen Sichtbarkeits-Änderungen). */
  const dropIsolation = useCallback(() => {
    savedHidden.current = null
    setIsolatedId(null)
  }, [])

  /** Vorherigen Sichtbarkeitszustand wiederherstellen. */
  const exitIsolation = useCallback(() => {
    if (savedHidden.current) setHiddenIds(savedHidden.current)
    dropIsolation()
  }, [dropIsolation])

  const select = useCallback(
    (id: string | null) => {
      // Eine andere (z. B. über den Tutor gewählte) Struktur wäre unsichtbar → Isolierung beenden.
      if (id !== null && savedHidden.current && id !== isolatedId) exitIsolation()
      setSelectedId(id)
    },
    [isolatedId, exitIsolation],
  )

  /** Mehrere Strukturen ein- oder ausblenden; ausgeblendete werden abgewählt. */
  const setVisibility = useCallback((ids: string[], visible: boolean) => {
    dropIsolation()
    setHiddenIds((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (visible ? next.delete(id) : next.add(id)))
      return next
    })
    if (!visible) setSelectedId((cur) => (cur && ids.includes(cur) ? null : cur))
  }, [dropIsolation])

  const toggleVisibility = useCallback(
    (id: string) => setVisibility([id], hiddenIds.has(id)),
    [hiddenIds, setVisibility],
  )

  const setSystemVisibility = useCallback(
    (system: AnatomySystem, visible: boolean) =>
      setVisibility(structures.filter((s) => s.system === system).map((s) => s.id), visible),
    [setVisibility],
  )

  /** Eine Muskelschicht ein- oder ausblenden. */
  const setLayerVisibility = useCallback(
    (layer: MuscleLayer, visible: boolean) =>
      setVisibility(structures.filter((s) => s.muscleLayer === layer).map((s) => s.id), visible),
    [setVisibility],
  )

  /** Nur eine Muskelschicht zeigen: die andere Schicht wird ausgeblendet, alle übrigen Systeme bleiben unverändert. */
  const showOnlyLayer = useCallback((layer: MuscleLayer) => {
    dropIsolation()
    const other = structures.filter((s) => s.muscleLayer && s.muscleLayer !== layer).map((s) => s.id)
    const mine = structures.filter((s) => s.muscleLayer === layer).map((s) => s.id)
    setHiddenIds((prev) => {
      const next = new Set(prev)
      other.forEach((id) => next.add(id))
      mine.forEach((id) => next.delete(id))
      return next
    })
    setSelectedId((cur) => (cur && other.includes(cur) ? null : cur))
  }, [dropIsolation])

  /** Nur ein System zeigen, alle anderen ausblenden. */
  const showOnlySystem = useCallback((system: AnatomySystem) => {
    dropIsolation()
    const hide = structures.filter((s) => s.system !== system).map((s) => s.id)
    setHiddenIds(new Set(hide))
    setSelectedId((cur) => (cur && hide.includes(cur) ? null : cur))
  }, [dropIsolation])

  const showAll = useCallback(() => {
    dropIsolation()
    setHiddenIds(new Set())
  }, [dropIsolation])

  /** Nur diese Struktur zeigen, alle anderen ausblenden; sie bleibt ausgewählt. Der alte Zustand wird gemerkt. */
  const isolate = useCallback(
    (id: string) => {
      setIsolatedId(id)
      setHiddenIds((prev) => {
        // Nur beim ersten Isolieren merken (idempotent, auch bei doppeltem Aufruf im StrictMode).
        if (!savedHidden.current) savedHidden.current = prev
        return new Set(structures.filter((s) => s.id !== id).map((s) => s.id))
      })
      setSelectedId(id)
    },
    [],
  )

  /** Struktur einblenden und auswählen (z. B. aus der Suche). */
  const focus = useCallback(
    (id: string) => {
      setVisibility([id], true)
      setSelectedId(id)
    },
    [setVisibility],
  )

  const visibleStructures = useMemo(
    () => visibleForSelection(structures, hiddenIds, selectedId, autoIsolate),
    [hiddenIds, selectedId, autoIsolate],
  )
  const selected = structures.find((s) => s.id === selectedId) ?? null
  const autoIsolating = isAutoIsolating(autoIsolate, selectedId)

  return {
    autoIsolate,
    setAutoIsolate,
    autoIsolating,
    selected,
    selectedId,
    hiddenIds,
    visibleStructures,
    select,
    toggleVisibility,
    setSystemVisibility,
    setLayerVisibility,
    showOnlyLayer,
    showOnlySystem,
    showAll,
    isolate,
    isolatedId,
    exitIsolation,
    focus,
  }
}
