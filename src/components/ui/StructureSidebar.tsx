import { useMemo, useState } from 'react'
import type { AnatomyStructure, AnatomySystem, MuscleLayer } from '../../types/anatomy'
import { searchStructures } from '../../utils/search'

/** Beschriftungen der Muskelschichten. */
const LAYER_LABELS: Record<MuscleLayer, string> = {
  superficial: 'Oberflächliche Muskulatur',
  deep: 'Tiefe Muskulatur',
}
const LAYERS: MuscleLayer[] = ['superficial', 'deep']

interface StructureSidebarProps {
  structures: AnatomyStructure[]
  selectedId: string | null
  hiddenIds: ReadonlySet<string>
  onFocus: (id: string) => void
  onToggleVisibility: (id: string) => void
  onSetSystemVisibility: (system: AnatomySystem, visible: boolean) => void
  onShowOnlySystem: (system: AnatomySystem) => void
  onSetLayerVisibility: (layer: MuscleLayer, visible: boolean) => void
  onShowOnlyLayer: (layer: MuscleLayer) => void
  onShowAll: () => void
  /** Nur mobil relevant: Schublade geöffnet. */
  open?: boolean
}

/** Seitenleiste: Suche und Ein-/Ausblenden der Strukturen, gruppiert nach System. */
export function StructureSidebar({
  structures,
  selectedId,
  hiddenIds,
  onFocus,
  onToggleVisibility,
  onSetSystemVisibility,
  onShowOnlySystem,
  onSetLayerVisibility,
  onShowOnlyLayer,
  onShowAll,
  open = false,
}: StructureSidebarProps) {
  const [query, setQuery] = useState('')

  // Ebenen: alle Systeme mit Anzahl sichtbarer Strukturen (unabhängig von der Suche)
  const layers = useMemo(() => {
    const map = new Map<AnatomySystem, { total: number; visible: number }>()
    for (const s of structures) {
      const entry = map.get(s.system) ?? { total: 0, visible: 0 }
      entry.total += 1
      if (!hiddenIds.has(s.id)) entry.visible += 1
      map.set(s.system, entry)
    }
    return [...map.entries()]
  }, [structures, hiddenIds])
  // Muskelschichten: Anzahl sichtbarer Muskeln je Schicht
  const muscleLayers = useMemo(
    () =>
      LAYERS.map((layer) => {
        const items = structures.filter((s) => s.muscleLayer === layer)
        return { layer, total: items.length, visible: items.filter((s) => !hiddenIds.has(s.id)).length }
      }),
    [structures, hiddenIds],
  )
  const results = useMemo(() => searchStructures(structures, query), [structures, query])

  const groups = useMemo(() => {
    // Das Muskelsystem wird in zwei Abschnitte (oberflächlich/tief) geteilt.
    const map = new Map<string, { title: string; items: AnatomyStructure[] }>()
    for (const s of results) {
      const layer = s.system === 'Muskelsystem' ? s.muscleLayer : undefined
      const key = layer ? `${s.system}:${layer}` : s.system
      const title = layer ? LAYER_LABELS[layer] : s.system
      const group = map.get(key) ?? { title, items: [] }
      group.items.push(s)
      map.set(key, group)
    }
    return [...map.entries()]
  }, [results])

  return (
    <nav className={`sidebar${open ? ' sidebar--open' : ''}`} aria-label="Strukturen">
      <div className="sidebar__search">
        <input
          type="search"
          placeholder="Struktur suchen …"
          aria-label="Struktur suchen"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results.length > 0) onFocus(results[0].id)
          }}
        />
      </div>

      <div className="layers" role="group" aria-label="Systemebenen">
        {layers.map(([system, { total, visible }]) => (
          <div key={system} className={`layers__chip${visible > 0 ? ' is-on' : ''}`}>
            <button
              type="button"
              className="layers__toggle"
              aria-pressed={visible > 0}
              title={visible > 0 ? `${system} ausblenden` : `${system} einblenden`}
              onClick={() => onSetSystemVisibility(system, visible === 0)}
            >
              {system.replace(/system$/, '')} <small>{visible}/{total}</small>
            </button>
            <button
              type="button"
              className="layers__solo"
              title={`Nur ${system} zeigen`}
              aria-label={`Nur ${system} zeigen`}
              onClick={() => onShowOnlySystem(system)}
            >
              Nur
            </button>
          </div>
        ))}
      </div>

      <div className="layers layers--muscle" role="group" aria-label="Muskelschichten">
        {muscleLayers.map(({ layer, total, visible }) => (
          <div key={layer} className={`layers__chip${visible > 0 ? ' is-on' : ''}`}>
            <button
              type="button"
              className="layers__toggle"
              aria-pressed={visible > 0}
              title={visible > 0 ? `${LAYER_LABELS[layer]} ausblenden` : `${LAYER_LABELS[layer]} einblenden`}
              onClick={() => onSetLayerVisibility(layer, visible === 0)}
            >
              {LAYER_LABELS[layer]} <small>{visible}/{total}</small>
            </button>
            <button
              type="button"
              className="layers__solo"
              title={`Nur ${LAYER_LABELS[layer]} zeigen (andere Muskelschicht ausblenden)`}
              aria-label={`Nur ${LAYER_LABELS[layer]} zeigen`}
              onClick={() => onShowOnlyLayer(layer)}
            >
              Nur
            </button>
          </div>
        ))}
      </div>

      <div className="sidebar__toolbar">
        <span>{hiddenIds.size > 0 ? `${hiddenIds.size} ausgeblendet` : 'Alle sichtbar'}</span>
        <button type="button" onClick={onShowAll} disabled={hiddenIds.size === 0}>
          Alle einblenden
        </button>
      </div>

      {groups.length === 0 && <p className="sidebar__empty">Keine Treffer für „{query}“.</p>}

      {groups.map(([key, { title, items }]) => {
        const allHidden = items.every((s) => hiddenIds.has(s.id))
        const layer = items[0].system === 'Muskelsystem' ? items[0].muscleLayer : undefined
        return (
          <section key={key} className="sidebar__group">
            <header>
              <h2>{title}</h2>
              <button
                type="button"
                onClick={() =>
                  layer ? onSetLayerVisibility(layer, allHidden) : onSetSystemVisibility(items[0].system, allHidden)
                }
              >
                {allHidden ? 'Einblenden' : 'Ausblenden'}
              </button>
            </header>
            <ul>
              {items.map((s) => {
                const hidden = hiddenIds.has(s.id)
                return (
                  <li key={s.id} className={s.id === selectedId ? 'is-selected' : undefined}>
                    <label className="sidebar__toggle" title={hidden ? 'Einblenden' : 'Ausblenden'}>
                      <input
                        type="checkbox"
                        checked={!hidden}
                        onChange={() => onToggleVisibility(s.id)}
                        aria-label={`${s.name} ${hidden ? 'einblenden' : 'ausblenden'}`}
                      />
                    </label>
                    <button
                      type="button"
                      className={`sidebar__item${hidden ? ' is-hidden' : ''}`}
                      onClick={() => onFocus(s.id)}
                    >
                      <span className="sidebar__swatch" style={{ background: s.color }} />
                      <span>
                        {s.name}
                        <small>{s.latinName}</small>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </nav>
  )
}
