import type { Vec3 } from '../types/anatomy'

/** Achse der Schnittebene: x = Sagittal (links/rechts), y = Horizontal (oben/unten), z = Frontal (vorn/hinten). */
export type ClipAxis = 'x' | 'y' | 'z'

/** Schnittebene: alles jenseits von `position` auf der Achse wird abgeschnitten. */
export interface SectionPlane {
  axis: ClipAxis
  position: number
  /** true → die andere Seite abschneiden. */
  flip: boolean
}

/** Wertebereich des Schnitt-Reglers je Achse (Weltkoordinaten, Körper ca. 0–3 m hoch). */
export const CLIP_RANGE: Record<ClipAxis, { min: number; max: number; label: string }> = {
  y: { min: 0, max: 3, label: 'Horizontal' },
  x: { min: -0.7, max: 0.7, label: 'Sagittal' },
  z: { min: -0.4, max: 0.4, label: 'Frontal' },
}

/** Mittelpunkt des Körpers (Weltkoordinaten), von dem aus die Teile auseinanderrücken. */
export const BODY_CENTER: Vec3 = [0, 1.5, 0]

/** Maximale Verschiebung (bei Regler = 1) in Metern. */
export const MAX_EXPLODE_DISTANCE = 0.9

/**
 * Verschiebung eines Teils bei der Explosionsansicht: vom Körpermittelpunkt weg,
 * proportional zu `amount` (0–1). Liegt das Teil im Mittelpunkt, bleibt es stehen.
 */
export function explodeOffset(center: Vec3, amount: number, origin: Vec3 = BODY_CENTER): Vec3 {
  const d: Vec3 = [center[0] - origin[0], center[1] - origin[1], center[2] - origin[2]]
  const len = Math.hypot(d[0], d[1], d[2])
  if (len < 1e-6 || amount <= 0) return [0, 0, 0]
  const k = (amount * MAX_EXPLODE_DISTANCE) / len
  return [d[0] * k, d[1] * k, d[2] * k]
}

/** Welche Strukturen beim Auseinanderziehen wandern: alle oder nur die ausgewählte. */
export type ExplodeScope = 'all' | 'selected'

/**
 * Regler-Wert (0–1), der für die Struktur `id` gilt. Im Modus „selected“ bewegt sich nur
 * die ausgewählte Struktur; ohne Auswahl bleibt alles stehen.
 */
export function explodeAmountFor(id: string, amount: number, scope: ExplodeScope, selectedId: string | null): number {
  if (scope === 'all') return amount
  return selectedId !== null && id === selectedId ? amount : 0
}

/** Normale und Konstante der Ebene (Three.js: Punkte mit n·p + c ≥ 0 bleiben sichtbar). */
export function planeEquation({ axis, position, flip }: SectionPlane): { normal: Vec3; constant: number } {
  const sign = flip ? 1 : -1
  const normal: Vec3 = [axis === 'x' ? sign : 0, axis === 'y' ? sign : 0, axis === 'z' ? sign : 0]
  return { normal, constant: -sign * position }
}
