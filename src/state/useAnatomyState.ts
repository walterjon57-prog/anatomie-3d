import { useCallback, useMemo, useState } from 'react'
import { initiallyHiddenIds, structures } from '../data/structures'
import type { AnatomySystem, MuscleLayer } from '../types/anatomy'

/** Zentraler UI-Zustand: ausgewählte und ausgeblendete Strukturen. */
export function useAnatomyState() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hiddenIds, setHiddenIds] = useState<ReadonlySet<string>>(() => new Set(initiallyHiddenIds))

  const select = useCallback((id: string | null) => setSelectedId(id), [])

  /** Mehrere Strukturen ein- oder ausblenden; ausgeblendete werden abgewählt. */
  const setVisibility = useCallback((ids: string[], visible: boolean) => {
    setHiddenIds((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (visible ? next.delete(id) : next.add(id)))
      return next
    })
    if (!visible) setSelectedId((cur) => (cur && ids.includes(cur) ? null : cur))
  }, [])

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
    const other = structures.filter((s) => s.muscleLayer && s.muscleLayer !== layer).map((s) => s.id)
    const mine = structures.filter((s) => s.muscleLayer === layer).map((s) => s.id)
    setHiddenIds((prev) => {
      const next = new Set(prev)
      other.forEach((id) => next.add(id))
      mine.forEach((id) => next.delete(id))
      return next
    })
    setSelectedId((cur) => (cur && other.includes(cur) ? null : cur))
  }, [])

  /** Nur ein System zeigen, alle anderen ausblenden. */
  const showOnlySystem = useCallback((system: AnatomySystem) => {
    const hide = structures.filter((s) => s.system !== system).map((s) => s.id)
    setHiddenIds(new Set(hide))
    setSelectedId((cur) => (cur && hide.includes(cur) ? null : cur))
  }, [])

  const showAll = useCallback(() => setHiddenIds(new Set()), [])

  /** Nur diese Struktur zeigen, alle anderen ausblenden; sie bleibt ausgewählt. */
  const isolate = useCallback((id: string) => {
    setHiddenIds(new Set(structures.filter((s) => s.id !== id).map((s) => s.id)))
    setSelectedId(id)
  }, [])

  /** Struktur einblenden und auswählen (z. B. aus der Suche). */
  const focus = useCallback(
    (id: string) => {
      setVisibility([id], true)
      setSelectedId(id)
    },
    [setVisibility],
  )

  const visibleStructures = useMemo(() => structures.filter((s) => !hiddenIds.has(s.id)), [hiddenIds])
  const selected = structures.find((s) => s.id === selectedId) ?? null

  return {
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
    focus,
  }
}
