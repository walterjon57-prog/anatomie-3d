import { useState } from 'react'
import type { AnatomyStructure } from '../../types/anatomy'
import { ATTACHMENT_STYLE, type AttachmentKind, type MuscleAttachments } from '../../data/muscleAttachments'
import { getStructure } from '../../data/structures'
import { Collapsible } from './Collapsible'

interface InfoPanelProps {
  structure: AnatomyStructure | null
  onClose: () => void
  /** true, wenn die Struktur gerade einzeln betrachtet wird. */
  isolated?: boolean
  /** Einzeln betrachten ein-/ausschalten. */
  onToggleIsolation?: () => void
  /** Ursprung und Ansatz des gewählten Muskels (falls hinterlegt). */
  attachments?: MuscleAttachments | null
  showAttachments?: boolean
  onShowAttachmentsChange?: (value: boolean) => void
}

/** Auf schmalen Bildschirmen startet das Panel als kompakte Leiste, damit das Modell frei bleibt. */
const startsExpanded = () => !window.matchMedia('(max-width: 720px)').matches

/** Schwebendes Panel mit Lerninhalten zur ausgewählten Struktur; per Kopfleiste ein- und ausklappbar. */
export function InfoPanel({
  structure,
  onClose,
  isolated = false,
  onToggleIsolation,
  attachments = null,
  showAttachments = true,
  onShowAttachmentsChange,
}: InfoPanelProps) {
  // Die Wahl bleibt beim Wechsel der Auswahl erhalten (Komponente bleibt eingehängt).
  const [expanded, setExpanded] = useState(startsExpanded)
  const toggle = () => setExpanded((v) => !v)
  const collapsedClass = expanded ? '' : ' info-panel--collapsed'

  if (!structure) {
    return (
      <aside className={`info-panel info-panel--empty${collapsedClass}`}>
        <h2>
          <button type="button" className="info-panel__bar" aria-expanded={expanded} aria-controls="info-panel-body" onClick={toggle}>
            <span className="info-panel__title">Struktur auswählen</span>
            <span className="info-panel__chevron" aria-hidden="true" />
          </button>
        </h2>
        <Collapsible open={expanded} id="info-panel-body">
          <p>Klicke bzw. tippe auf ein Objekt im 3D-Modell, um mehr darüber zu erfahren.</p>
          <p className="info-panel__touch-hint">Ein Finger dreht das Modell, zwei Finger zoomen und verschieben.</p>
        </Collapsible>
      </aside>
    )
  }

  return (
    <aside className={`info-panel info-panel--selected${collapsedClass}`} aria-live="polite">
      <button className="info-panel__close" onClick={onClose} aria-label="Infopanel schließen">
        ×
      </button>
      <h2>
        <button
          type="button"
          className="info-panel__bar"
          aria-expanded={expanded}
          aria-controls="info-panel-body"
          aria-label={`${structure.name} – Details ${expanded ? 'einklappen' : 'ausklappen'}`}
          onClick={toggle}
        >
          <span className="info-panel__title">{structure.name}</span>
          <span className="info-panel__latin">{structure.latinName}</span>
          <span className="info-panel__chevron" aria-hidden="true" />
        </button>
      </h2>
      <Collapsible open={expanded} id="info-panel-body">
        <span className="info-panel__system">{structure.system}</span>
        <p>{structure.description}</p>
        {attachments && (
          <AttachmentLegend attachments={attachments} show={showAttachments} onShowChange={onShowAttachmentsChange} />
        )}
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
      </Collapsible>
    </aside>
  )
}

interface AttachmentLegendProps {
  attachments: MuscleAttachments
  show: boolean
  onShowChange?: (value: boolean) => void
}

/** Legende „Ursprung / Ansatz“ mit Farben, Knochen und Stelle; Schalter blendet die Zonen im Modell ein/aus. */
function AttachmentLegend({ attachments, show, onShowChange }: AttachmentLegendProps) {
  return (
    <section className="attachments" aria-label="Ursprung und Ansatz">
      <div className="attachments__head">
        <h3>Ursprung und Ansatz</h3>
        {onShowChange && (
          <label className="attachments__toggle">
            <input type="checkbox" checked={show} onChange={(e) => onShowChange(e.target.checked)} />
            Im Modell zeigen
          </label>
        )}
      </div>
      {(['origin', 'insertion'] as const).map((kind) => (
        <AttachmentGroup key={kind} kind={kind} sites={attachments[kind]} dimmed={!show} />
      ))}
    </section>
  )
}

function AttachmentGroup({ kind, sites, dimmed }: { kind: AttachmentKind; sites: MuscleAttachments['origin']; dimmed: boolean }) {
  const style = ATTACHMENT_STYLE[kind]
  if (sites.length === 0) return null
  return (
    <div className={`attachments__group${dimmed ? ' attachments__group--off' : ''}`}>
      <span className="attachments__kind">
        <i className="attachments__swatch" style={{ background: style.color }} aria-hidden="true" />
        {style.label}
      </span>
      <ul>
        {sites.map((site) => {
          const bone = site.boneId ? getStructure(site.boneId)?.name : null
          return (
            <li key={`${site.boneId ?? ''}${site.label}`}>
              {bone && <strong>{bone}: </strong>}
              {site.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
