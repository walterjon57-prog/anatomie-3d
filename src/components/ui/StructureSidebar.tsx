import { useMemo, useState } from 'react'
import type { AnatomyStructure, AnatomySystem } from '../../types/anatomy'
import { searchStructures } from '../../utils/search'

interface StructureSidebarProps {
  structures: AnatomyStructure[]
  selectedId: string | null
  hiddenIds: ReadonlySet<string>
  onFocus: (id: string) => void
  onToggleVisibility: (id: string) => void
  onSetSystemVisibility: (system: AnatomySystem, visible: boolean) => void
  onShowAll: () => void
}

/** Seitenleiste: Suche und Ein-/Ausblenden der Strukturen, gruppiert nach System. */
export function StructureSidebar({
  structures,
  selectedId,
  hiddenIds,
  onFocus,
  onToggleVisibility,
  onSetSystemVisibility,
  onShowAll,
}: StructureSidebarProps) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchStructures(structures, query), [structures, query])

  const groups = useMemo(() => {
    const map = new Map<AnatomySystem, AnatomyStructure[]>()
    for (const s of results) map.set(s.system, [...(map.get(s.system) ?? []), s])
    return [...map.entries()]
  }, [results])

  return (
    <nav className="sidebar" aria-label="Strukturen">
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

      <div className="sidebar__toolbar">
        <span>{hiddenIds.size > 0 ? `${hiddenIds.size} ausgeblendet` : 'Alle sichtbar'}</span>
        <button type="button" onClick={onShowAll} disabled={hiddenIds.size === 0}>
          Alle einblenden
        </button>
      </div>

      {groups.length === 0 && <p className="sidebar__empty">Keine Treffer für „{query}“.</p>}

      {groups.map(([system, items]) => {
        const allHidden = items.every((s) => hiddenIds.has(s.id))
        return (
          <section key={system} className="sidebar__group">
            <header>
              <h2>{system}</h2>
              <button type="button" onClick={() => onSetSystemVisibility(system, allHidden)}>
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
