import type { ReactNode } from 'react'

export type AppMode = 'explore' | 'quiz' | 'progress'

interface HeaderProps {
  mode: AppMode
  onModeChange: (mode: AppMode) => void
  /** Platz rechts in der Kopfzeile, z. B. für das Konto-Menü. */
  trailing?: ReactNode
  /** Lernfortschritt-Reiter nur für angemeldete Personen. */
  showProgress?: boolean
}

const MODES: { id: AppMode; label: string }[] = [
  { id: 'explore', label: 'Erkunden' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'progress', label: 'Fortschritt' },
]

/** Kopfzeile mit Titel, Moduswahl und Steuerungshinweisen. */
export function Header({ mode, onModeChange, trailing, showProgress }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <h1>Anatomie 3D</h1>
        <div className="mode-switch" role="tablist" aria-label="Modus">
          {MODES.filter((m) => m.id !== 'progress' || showProgress).map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={mode === m.id ? 'is-active' : undefined}
              onClick={() => onModeChange(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <p className="app-header__hint">
        <span>Ziehen: drehen</span>
        <span>Mausrad: zoomen</span>
        <span>Rechtsklick + Ziehen: verschieben</span>
        <span>Klick: Struktur auswählen</span>
      </p>
      {trailing}
    </header>
  )
}
