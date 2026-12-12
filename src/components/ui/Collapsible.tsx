import type { ReactNode } from 'react'

interface CollapsibleProps {
  open: boolean
  id?: string
  className?: string
  children: ReactNode
}

/**
 * Bereich, der sanft ein- und ausklappt (Höhe per CSS-Grid animiert).
 * Eingeklappt ist er `inert` und `visibility: hidden` – kein Fokus, keine Klicks,
 * und er blockiert keine Gesten auf dem 3D-Modell.
 */
export function Collapsible({ open, id, className, children }: CollapsibleProps) {
  return (
    <div id={id} className={`collapsible${open ? '' : ' collapsible--closed'}${className ? ` ${className}` : ''}`} inert={!open}>
      <div className="collapsible__inner">{children}</div>
    </div>
  )
}
