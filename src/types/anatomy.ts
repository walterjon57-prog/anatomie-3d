/** Grundformen für Platzhaltermodelle (bis echte GLB-Modelle geladen werden). */
export type PrimitiveShape = 'sphere' | 'capsule' | 'box' | 'cylinder' | 'torus'

export type Vec3 = [number, number, number]

/** Ein einzelnes Mesh, aus dem eine Struktur zusammengesetzt ist. */
export interface PrimitiveMesh {
  shape: PrimitiveShape
  /** Geometrie-Argumente, abhängig von der Form (z. B. Radius, Höhe). */
  args: number[]
  position: Vec3
  rotation?: Vec3
  scale?: Vec3
}

export type AnatomySystem = 'Skelettsystem' | 'Herz-Kreislauf-System' | 'Atmungssystem' | 'Nervensystem'

/** Eine anklickbare anatomische Struktur mit Lerninhalt. */
export interface AnatomyStructure {
  id: string
  name: string
  latinName: string
  system: AnatomySystem
  description: string
  facts: string[]
  color: string
  meshes: PrimitiveMesh[]
}
