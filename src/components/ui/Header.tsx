import type { ReactNode } from 'react'

export type AppMode = 'explore' | 'quiz' | 'cards' | 'paths' | 'progress'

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
  { id: 'cards', label: 'Karteikarten' },
  { id: 'paths', label: 'Lernpfade' },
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
        <span className="hint-mouse">Ziehen: drehen</span>
        <span className="hint-mouse">Mausrad: zoomen</span>
        <span className="hint-mouse">Rechtsklick + Ziehen: verschieben</span>
        <span className="hint-mouse">Klick: Struktur auswählen</span>
        <span className="hint-touch">Ziehen: drehen</span>
        <span className="hint-touch">Zwei Finger: zoomen und verschieben</span>
        <span className="hint-touch">Tippen: Struktur auswählen</span>
      </p>
      {trailing}
    </header>
  )
}
