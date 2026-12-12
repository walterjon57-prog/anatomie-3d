import type { AnatomyStructure } from '../../types/anatomy'

interface InfoPanelProps {
  structure: AnatomyStructure | null
  onClose: () => void
  /** true, wenn die Struktur gerade einzeln betrachtet wird. */
  isolated?: boolean
  /** Einzeln betrachten ein-/ausschalten. */
  onToggleIsolation?: () => void
}

/** Seitliches Panel mit Lerninhalten zur ausgewählten Struktur. */
export function InfoPanel({ structure, onClose, isolated = false, onToggleIsolation }: InfoPanelProps) {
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
      {onToggleIsolation && (
        <button type="button" className="info-panel__isolate" aria-pressed={isolated} onClick={onToggleIsolation}>
          {isolated ? 'Alle wieder anzeigen' : 'Einzeln betrachten'}
        </button>
      )}
    </aside>
  )
}
