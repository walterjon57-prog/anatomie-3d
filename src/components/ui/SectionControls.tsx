import { CLIP_RANGE, type ClipAxis, type ExplodeScope } from '../../utils/sectionView'

interface SectionControlsProps {
  explode: number
  onExplodeChange: (value: number) => void
  explodeScope: ExplodeScope
  onExplodeScopeChange: (scope: ExplodeScope) => void
  /** true, wenn eine Struktur ausgewählt ist. */
  hasSelection: boolean
  /** true, wenn „Nur ausgewählte“ durch die Auto-Einzelansicht fest gilt. */
  scopeLocked: boolean
  autoIsolate: boolean
  onAutoIsolateChange: (value: boolean) => void
  /** true, wenn gerade eine Struktur einzeln betrachtet wird. */
  isolated: boolean
  onToggleIsolation: () => void
  axis: ClipAxis | 'off'
  onAxisChange: (axis: ClipAxis | 'off') => void
  position: number
  onPositionChange: (value: number) => void
  flip: boolean
  onFlipChange: (value: boolean) => void
}

const AXES: (ClipAxis | 'off')[] = ['off', 'y', 'x', 'z']

/** Regler für Explosionsansicht und Schnittebene (Erkunden-Modus). */
export function SectionControls(p: SectionControlsProps) {
  const range = p.axis === 'off' ? null : CLIP_RANGE[p.axis]
  return (
    <div className="section-controls">
      <label className="section-controls__row">
        Auseinanderziehen
        <input type="range" min={0} max={1} step={0.02} value={p.explode} onChange={(e) => p.onExplodeChange(Number(e.target.value))} />
        <span>{Math.round(p.explode * 100)} %</span>
      </label>
      <div className="section-controls__row" role="group" aria-label="Auseinanderziehen für">
        {(['all', 'selected'] as const).map((scope) => (
          <button
            key={scope}
            type="button"
            className={`section-controls__chip${p.explodeScope === scope ? ' section-controls__chip--on' : ''}`}
            aria-pressed={p.explodeScope === scope}
            disabled={p.scopeLocked && scope === 'all'}
            onClick={() => p.onExplodeScopeChange(scope)}
          >
            {scope === 'all' ? 'Alle Strukturen' : 'Nur ausgewählte'}
          </button>
        ))}
        {p.explodeScope === 'selected' && !p.hasSelection && <span>Erst eine Struktur wählen</span>}
      </div>
      <div className="section-controls__row">
        <button
          type="button"
          className={`section-controls__chip${p.autoIsolate ? ' section-controls__chip--on' : ''}`}
          aria-pressed={p.autoIsolate}
          title="Bei Auswahl nur die gewählte Struktur zeigen"
          onClick={() => p.onAutoIsolateChange(!p.autoIsolate)}
        >
          Auto-Isolieren {p.autoIsolate ? 'an' : 'aus'}
        </button>
        <button
          type="button"
          className={`section-controls__chip${p.isolated ? ' section-controls__chip--on' : ''}`}
          aria-pressed={p.isolated}
          disabled={!p.hasSelection && !p.isolated}
          onClick={p.onToggleIsolation}
        >
          {p.isolated ? 'Alle wieder anzeigen' : 'Einzeln betrachten'}
        </button>
      </div>
      <div className="section-controls__row" role="group" aria-label="Schnittebene">
        Schnitt
        {AXES.map((a) => (
          <button
            key={a}
            type="button"
            className={`section-controls__chip${p.axis === a ? ' section-controls__chip--on' : ''}`}
            aria-pressed={p.axis === a}
            onClick={() => p.onAxisChange(a)}
          >
            {a === 'off' ? 'Aus' : CLIP_RANGE[a].label}
          </button>
        ))}
      </div>
      {range && (
        <div className="section-controls__row">
          <input
            type="range"
            aria-label="Position der Schnittebene"
            min={range.min}
            max={range.max}
            step={0.01}
            value={p.position}
            onChange={(e) => p.onPositionChange(Number(e.target.value))}
          />
          <button type="button" className="section-controls__chip" onClick={() => p.onFlipChange(!p.flip)}>
            Seite wechseln
          </button>
        </div>
      )}
    </div>
  )
}
