/** Grundformen für Platzhaltermodelle (Fallback, wenn kein GLB-Modell geladen ist). */
export type PrimitiveShape = 'sphere' | 'capsule' | 'box' | 'cylinder' | 'torus'

export type Vec3 = [number, number, number]

/** Ein einzelnes Platzhalter-Mesh, aus dem eine Struktur zusammengesetzt ist. */
export interface PrimitiveMesh {
  shape: PrimitiveShape
  /** Geometrie-Argumente, abhängig von der Form (z. B. Radius, Höhe). */
  args: number[]
  position: Vec3
  rotation?: Vec3
  scale?: Vec3
}

export type AnatomySystem =
  | 'Skelettsystem'
  | 'Muskelsystem'
  | 'Herz-Kreislauf-System'
  | 'Atmungssystem'
  | 'Verdauungssystem'
  | 'Harnsystem'
  | 'Nervensystem'
  | 'Gelenke und Bänder'

/** Schicht der Muskulatur: oberflächlich (direkt unter Haut/Faszie) oder tief (von anderen Muskeln überdeckt). */
export type MuscleLayer = 'superficial' | 'deep'

/** Eine anklickbare anatomische Struktur mit Lerninhalt. */
export interface AnatomyStructure {
  id: string
  name: string
  latinName: string
  system: AnatomySystem
  description: string
  facts: string[]
  color: string
  /**
   * Name des Knotens im GLB-Modell. Standard: die `id`.
   * Alle Meshes unterhalb dieses Knotens gehören zur Struktur.
   */
  modelNode?: string
  /**
   * Nur im Erkunden-Modus: dort anfangs ausgeblendet (die Struktur würde sonst Skelett und Organe
   * verdecken) und nicht Teil des Quiz.
   */
  exploreOnly?: boolean
  /** Nur bei Muskeln: Schicht für die Steuerung „Oberflächliche/Tiefe Muskulatur“. */
  muscleLayer?: MuscleLayer
  /** Ersatzgeometrie, falls das GLB-Modell fehlt oder den Knoten nicht enthält. */
  placeholderMeshes: PrimitiveMesh[]
}

/** Hervorhebung einer Struktur in der 3D-Ansicht. */
/**
 * - `selected-ghost`: ausgewählt, aber halbtransparent (Muskel mit sichtbarem Ursprung/Ansatz),
 * - `attachment`: Knochen mit Ursprungs-/Ansatzzone – bleibt deckend und unverändert in der Farbe.
 */
export type PartHighlight = 'selected' | 'selected-ghost' | 'attachment' | 'correct' | 'wrong'

/** Beschreibt die GLB-Datei, aus der die Strukturen geladen werden. */
export interface ModelSource {
  /** Pfad relativ zu `public/`, z. B. `/models/koerper.glb`. */
  url: string
  /** Lizenz-/Quellenangabe, die in der Oberfläche angezeigt wird (Pflicht bei CC BY-SA). */
  attribution?: string
}
