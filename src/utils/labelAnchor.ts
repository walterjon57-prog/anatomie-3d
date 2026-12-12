import { Box3, BufferAttribute, Mesh, Object3D, Vector3 } from 'three'

/** Maximal so viele Vertices pro Mesh werden ausgewertet (reicht für eine Mittelpunktsschätzung). */
const MAX_SAMPLES_PER_MESH = 4000

/**
 * Ankerpunkt für eine Beschriftung. Normalerweise der Mittelpunkt der Struktur.
 * Paarige Strukturen (z. B. Speiche links + rechts, auch in einem Mesh) lägen damit
 * auf der Körpermitte: Gibt es um die Mitte (x) eine Lücke ohne Geometrie, wird nur die
 * Seite mit mehr Vertices verwendet. Gibt null zurück, wenn der Knoten keine Geometrie hat.
 */
export function getLabelAnchor(object: Object3D): Vector3 | null {
  object.updateWorldMatrix(true, true)
  const points: Vector3[] = []
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return
    const position = child.geometry?.getAttribute('position') as BufferAttribute | undefined
    if (!position) return
    const step = Math.max(1, Math.ceil(position.count / MAX_SAMPLES_PER_MESH))
    for (let i = 0; i < position.count; i += step) {
      points.push(new Vector3().fromBufferAttribute(position, i).applyMatrix4(child.matrixWorld))
    }
  })
  if (points.length === 0) return null

  const all = new Box3().setFromPoints(points)
  const width = all.max.x - all.min.x
  const mid = (all.max.x + all.min.x) / 2

  // Lücke von ±8 % der Breite um die Mitte → zwei getrennte Seiten (paarig).
  const gap = width * 0.08
  const left = points.filter((p) => p.x < mid - gap)
  const right = points.filter((p) => p.x > mid + gap)
  const hasGap = left.length > 0 && right.length > 0 && left.length + right.length === points.length
  if (!hasGap) return all.getCenter(new Vector3())

  return new Box3().setFromPoints(left.length >= right.length ? left : right).getCenter(new Vector3())
}
