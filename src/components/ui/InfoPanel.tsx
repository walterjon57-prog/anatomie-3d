import type { AnatomyStructure } from '../../types/anatomy'

interface InfoPanelProps {
  structure: AnatomyStructure | null
  onClose: () => void
  /** Nur diese Struktur zeigen, alle anderen ausblenden. */
  onIsolate?: (id: string) => void
  /** Alle Strukturen wieder einblenden. */
  onShowAll?: () => void
  /** true, wenn aktuell Strukturen ausgeblendet sind. */
  hasHidden?: boolean
}

/** Seitliches Panel mit Lerninhalten zur ausgewählten Struktur. */
export function InfoPanel({ structure, onClose, onIsolate, onShowAll, hasHidden = false }: InfoPanelProps) {
  if (!structure) {
    return (
      <aside className="info-panel info-panel--empty">
        <h2>Struktur auswählen</h2>
        <p>Klicke bzw. tippe auf ein Objekt im 3D-Modell, um mehr darüber zu erfahren.</p>
        <p className="info-panel__touch-hint">Ein Finger dreht das Modell, zwei Finger zoomen und verschieben.</p>
      </aside>
    )
  }

  return (
    <aside className="info-panel" aria-live="polite">
      <button className="info-panel__close" onClick={onClose} aria-label="Infopanel schließen">
        ×
      </button>
      <span className="info-panel__system">{structure.system}</span>
      <h2>{structure.name}</h2>
      <p className="info-panel__latin">{structure.latinName}</p>
      <p>{structure.description}</p>
      <h3>Wissenswertes</h3>
      <ul>
        {structure.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      {onIsolate && (
        <button
          type="button"
          className="info-panel__isolate"
          onClick={() => (hasHidden && onShowAll ? onShowAll() : onIsolate(structure.id))}
        >
          {hasHidden ? 'Alle wieder zeigen' : 'Nur diese Struktur zeigen'}
        </button>
      )}
    </aside>
  )
}
