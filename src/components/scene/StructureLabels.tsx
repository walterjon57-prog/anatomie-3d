import type { AnatomyStructure } from '../../types/anatomy'

interface StructureLabelsProps {
  structures: AnatomyStructure[]
  /** Registriert bzw. entfernt das DOM-Element einer Beschriftung. */
  register: (id: string, el: HTMLElement | null) => void
  selectedId?: string | null
}

/** Beschriftungen als normales DOM über dem Canvas; Position setzt `LabelProjector`. */
export function StructureLabels({ structures, register, selectedId = null }: StructureLabelsProps) {
  return (
    <div className="labels" aria-hidden="true">
      {structures.map((s) => (
        <span
          key={s.id}
          ref={(el) => register(s.id, el)}
          className={`labels__item${s.id === selectedId ? ' labels__item--selected' : ''}`}
          style={{ display: 'none' }}
        >
          {s.name}
        </span>
      ))}
    </div>
  )
}
