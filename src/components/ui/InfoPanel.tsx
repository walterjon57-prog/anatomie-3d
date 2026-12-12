import type { AnatomyStructure } from '../../types/anatomy'

interface InfoPanelProps {
  structure: AnatomyStructure | null
  onClose: () => void
}

/** Seitliches Panel mit Lerninhalten zur ausgewählten Struktur. */
export function InfoPanel({ structure, onClose }: InfoPanelProps) {
  if (!structure) {
    return (
      <aside className="info-panel info-panel--empty">
        <h2>Struktur auswählen</h2>
        <p>Klicke auf ein Objekt im 3D-Modell, um mehr darüber zu erfahren.</p>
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
    </aside>
  )
}
