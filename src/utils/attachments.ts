import type { Vec3 } from '../types/anatomy'
import { DEFAULT_RADIUS, MIRROR_MIN_X, type AttachmentKind, type MuscleAttachments } from '../data/muscleAttachments'

/** Eine farbige Zone auf einem Knochen (Modellkoordinaten). */
export interface AttachmentZone {
  kind: AttachmentKind
  point: Vec3
  radius: number
}

/** Alle Knochen-IDs, an denen der Muskel entspringt oder ansetzt (ohne Doppelte). */
export function attachedBoneIds(att: MuscleAttachments): string[] {
  const ids = [...att.origin, ...att.insertion].flatMap((s) => (s.boneId && s.point ? [s.boneId] : []))
  return [...new Set(ids)]
}

/** Zonen je Knochen; seitliche Punkte werden an der Körpermitte (x = 0) gespiegelt. */
export function zonesByBone(att: MuscleAttachments): Map<string, AttachmentZone[]> {
  const map = new Map<string, AttachmentZone[]>()
  const add = (kind: AttachmentKind, sites: MuscleAttachments['origin']) => {
    for (const site of sites) {
      if (!site.boneId || !site.point) continue
      const radius = site.radius ?? DEFAULT_RADIUS
      const [x, y, z] = site.point
      const zones = map.get(site.boneId) ?? []
      zones.push({ kind, point: [x, y, z], radius })
      if (Math.abs(x) >= MIRROR_MIN_X) zones.push({ kind, point: [-x, y, z], radius })
      map.set(site.boneId, zones)
    }
  }
  add('origin', att.origin)
  add('insertion', att.insertion)
  return map
}

/** Ein Mesh als Rohdaten: Eckpunkte (xyz hintereinander) und optionaler Index. */
export interface MeshData {
  positions: ArrayLike<number>
  index: ArrayLike<number> | null
}

const distSq = (p: ArrayLike<number>, i: number, c: Vec3) => (p[i] - c[0]) ** 2 + (p[i + 1] - c[1]) ** 2 + (p[i + 2] - c[2]) ** 2

/** Eckpunkt mit dem kleinsten Abstand zu `point` über alle Meshes; `null` bei leeren Daten. */
export function nearestVertex(meshes: readonly MeshData[], point: Vec3): { position: Vec3; distance: number } | null {
  let best = Infinity
  let pos: Vec3 | null = null
  for (const { positions } of meshes) {
    for (let i = 0; i + 2 < positions.length; i += 3) {
      const d = distSq(positions, i, point)
      if (d < best) {
        best = d
        pos = [positions[i], positions[i + 1], positions[i + 2]]
      }
    }
  }
  return pos ? { position: pos, distance: Math.sqrt(best) } : null
}

/**
 * Dreiecke der Meshes, deren Schwerpunkt höchstens `radius` vom Mittelpunkt entfernt ist
 * (als nicht indizierte Eckpunkte, xyz hintereinander) – die farbige Fläche auf dem Knochen.
 */
export function collectPatch(meshes: readonly MeshData[], center: Vec3, radius: number): number[] {
  const out: number[] = []
  const r2 = radius * radius
  for (const { positions, index } of meshes) {
    const count = index ? index.length : Math.floor(positions.length / 3)
    for (let t = 0; t + 2 < count; t += 3) {
      const a = (index ? index[t] : t) * 3
      const b = (index ? index[t + 1] : t + 1) * 3
      const c = (index ? index[t + 2] : t + 2) * 3
      const mx = (positions[a] + positions[b] + positions[c]) / 3 - center[0]
      const my = (positions[a + 1] + positions[b + 1] + positions[c + 1]) / 3 - center[1]
      const mz = (positions[a + 2] + positions[b + 2] + positions[c + 2]) / 3 - center[2]
      if (mx * mx + my * my + mz * mz <= r2) {
        out.push(
          positions[a], positions[a + 1], positions[a + 2],
          positions[b], positions[b + 1], positions[b + 2],
          positions[c], positions[c + 1], positions[c + 2],
        )
      }
    }
  }
  return out
}
