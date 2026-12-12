import { describe, expect, it } from 'vitest'
import type { MuscleAttachments } from '../data/muscleAttachments'
import { attachedBoneIds, collectPatch, nearestVertex, zonesByBone } from './attachments'

const att: MuscleAttachments = {
  origin: [
    { boneId: 'scapula', label: 'A', point: [0.3, 2.8, -0.1], radius: 0.05 },
    { boneId: 'sternum', label: 'Mitte', point: [0.0, 2.7, 0.2] },
  ],
  insertion: [{ boneId: 'humerus', label: 'B', point: [0.4, 2.6, -0.05] }, { label: 'Sehnenplatte' }],
}

describe('zonesByBone', () => {
  it('spiegelt seitliche Punkte und lässt Mittellinienpunkte einfach', () => {
    const zones = zonesByBone(att)
    expect(zones.get('scapula')?.map((z) => z.point[0])).toEqual([0.3, -0.3])
    expect(zones.get('sternum')).toHaveLength(1)
    expect(zones.get('humerus')?.[0].kind).toBe('insertion')
  })
  it('übernimmt Radius und setzt sonst einen Standard', () => {
    const zones = zonesByBone(att)
    expect(zones.get('scapula')?.[0].radius).toBe(0.05)
    expect(zones.get('humerus')?.[0].radius).toBeGreaterThan(0)
  })
  it('ignoriert Stellen ohne Knochen', () => {
    expect([...zonesByBone(att).keys()].sort()).toEqual(['humerus', 'scapula', 'sternum'])
  })
})

describe('attachedBoneIds', () => {
  it('liefert jede Knochen-ID einmal', () => {
    expect(attachedBoneIds(att).sort()).toEqual(['humerus', 'scapula', 'sternum'])
  })
})

// Zwei Dreiecke: eins nahe am Ursprung, eins weit weg.
const mesh = { positions: [0, 0, 0, 1, 0, 0, 0, 1, 0, 10, 10, 10, 11, 10, 10, 10, 11, 10], index: [0, 1, 2, 3, 4, 5] }

describe('nearestVertex', () => {
  it('findet den nächsten Eckpunkt', () => {
    const n = nearestVertex([mesh], [0.9, 0.1, 0])
    expect(n?.position).toEqual([1, 0, 0])
    expect(n?.distance).toBeCloseTo(Math.hypot(0.1, 0.1))
  })
  it('gibt bei leeren Daten null zurück', () => {
    expect(nearestVertex([], [0, 0, 0])).toBeNull()
  })
})

describe('collectPatch', () => {
  it('nimmt nur Dreiecke in Reichweite', () => {
    expect(collectPatch([mesh], [0, 0, 0], 2)).toHaveLength(9)
  })
  it('funktioniert auch ohne Index', () => {
    const flat = { positions: mesh.positions, index: null }
    expect(collectPatch([flat], [10, 10, 10], 2)).toHaveLength(9)
  })
  it('liefert bei zu kleinem Radius nichts', () => {
    expect(collectPatch([mesh], [5, 5, 5], 0.1)).toEqual([])
  })
})
