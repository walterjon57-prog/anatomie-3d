import type { Vec3 } from '../types/anatomy'

/** Ursprung (proximal, meist ruhender Punkt) oder Ansatz (distal, meist bewegter Punkt) eines Muskels. */
export type AttachmentKind = 'origin' | 'insertion'

/** Farben und Bezeichnungen für die Darstellung (3D-Zonen und Legende). */
export const ATTACHMENT_STYLE: Record<AttachmentKind, { label: string; color: string }> = {
  origin: { label: 'Ursprung', color: '#10B981' },
  insertion: { label: 'Ansatz', color: '#F59E0B' },
}

/** Eine Stelle, an der ein Muskel am Skelett beginnt bzw. endet. */
export interface AttachmentSite {
  /** Knochen-Struktur (ID aus `structures`). Ohne Knochen (z. B. Sehnenplatte) gibt es nur den Legendeneintrag. */
  boneId?: string
  /** Anatomische Bezeichnung der Stelle, z. B. „Tuberositas deltoidea“. */
  label: string
  /**
   * Ungefähre Position in Modellkoordinaten (x seitlich, y oben, z vorn) für die rechte Körperseite
   * (x > 0). Sie rastet auf dem nächsten Punkt des Knochens ein; die linke Seite wird gespiegelt.
   * Punkte nahe der Körpermitte (|x| < `MIRROR_MIN_X`) werden nicht gespiegelt.
   */
  point?: Vec3
  /** Radius der farbigen Zone in Modellkoordinaten (Standard `DEFAULT_RADIUS`). */
  radius?: number
}

export interface MuscleAttachments {
  origin: AttachmentSite[]
  insertion: AttachmentSite[]
}

export const DEFAULT_RADIUS = 0.07
export const MIRROR_MIN_X = 0.04

/**
 * Ursprung und Ansatz je Muskel-ID. Neue Muskeln: Eintrag ergänzen – `data.test.ts` prüft die Knochen-IDs.
 * Die Koordinaten sind Näherungswerte (Körperhöhe 3,5; Blick nach +z); sie liegen auf oder nahe der Knochenoberfläche.
 */
export const muscleAttachments: Record<string, MuscleAttachments> = {
  pectoralis_major: {
    origin: [
      { boneId: 'clavicula', label: 'Mediale Hälfte (Pars clavicularis)', point: [0.12, 2.86, 0.05] },
      { boneId: 'sternum', label: 'Vorderfläche des Brustbeins (Pars sternocostalis)', point: [0.04, 2.7, 0.21], radius: 0.1 },
    ],
    insertion: [{ boneId: 'humerus', label: 'Crista tuberculi majoris', point: [0.36, 2.78, -0.02] }],
  },
  deltoideus: {
    origin: [
      { boneId: 'clavicula', label: 'Laterales Drittel (Pars clavicularis)', point: [0.26, 2.9, -0.03] },
      { boneId: 'scapula', label: 'Akromion und Spina scapulae', point: [0.28, 2.9, -0.15], radius: 0.09 },
    ],
    insertion: [{ boneId: 'humerus', label: 'Tuberositas deltoidea', point: [0.42, 2.6, -0.05] }],
  },
  trapezius: {
    origin: [
      { boneId: 'cranium', label: 'Protuberantia occipitalis externa', point: [0.0, 3.22, -0.22], radius: 0.08 },
      { boneId: 'columna', label: 'Dornfortsätze C7–Th12', point: [0.0, 2.75, -0.21], radius: 0.12 },
    ],
    insertion: [
      { boneId: 'clavicula', label: 'Laterales Drittel', point: [0.27, 2.9, -0.06] },
      { boneId: 'scapula', label: 'Akromion und Spina scapulae', point: [0.2, 2.9, -0.17], radius: 0.09 },
    ],
  },
  biceps_brachii: {
    origin: [
      { boneId: 'scapula', label: 'Tuberculum supraglenoidale und Processus coracoideus', point: [0.31, 2.84, -0.05] },
    ],
    insertion: [{ boneId: 'radius', label: 'Tuberositas radii', point: [0.5, 2.2, -0.04] }],
  },
  triceps_brachii: {
    origin: [
      { boneId: 'scapula', label: 'Tuberculum infraglenoidale', point: [0.29, 2.78, -0.11] },
      { boneId: 'humerus', label: 'Hinterfläche des Schafts', point: [0.43, 2.55, -0.1], radius: 0.09 },
    ],
    insertion: [{ boneId: 'ulna', label: 'Olecranon', point: [0.45, 2.29, -0.12] }],
  },
  brachialis: {
    origin: [{ boneId: 'humerus', label: 'Distale Vorderfläche des Schafts', point: [0.42, 2.43, -0.07], radius: 0.09 }],
    insertion: [{ boneId: 'ulna', label: 'Tuberositas ulnae', point: [0.45, 2.26, -0.06] }],
  },
  coracobrachialis: {
    origin: [{ boneId: 'scapula', label: 'Processus coracoideus', point: [0.29, 2.86, -0.03] }],
    insertion: [{ boneId: 'humerus', label: 'Mediale Schaftmitte', point: [0.4, 2.62, -0.06] }],
  },
  rotatorenmanschette: {
    origin: [{ boneId: 'scapula', label: 'Fossa supra- und infraspinata, Fossa subscapularis', point: [0.2, 2.75, -0.2], radius: 0.12 }],
    insertion: [{ boneId: 'humerus', label: 'Tuberculum majus und minus', point: [0.35, 2.84, -0.05] }],
  },
  teres_major: {
    origin: [{ boneId: 'scapula', label: 'Angulus inferior', point: [0.2, 2.62, -0.21] }],
    insertion: [{ boneId: 'humerus', label: 'Crista tuberculi minoris', point: [0.35, 2.74, -0.03] }],
  },
  rhomboidei: {
    origin: [{ boneId: 'columna', label: 'Dornfortsätze C6–Th4', point: [0.0, 2.9, -0.2], radius: 0.1 }],
    insertion: [{ boneId: 'scapula', label: 'Margo medialis', point: [0.13, 2.76, -0.2], radius: 0.1 }],
  },
  levator_scapulae: {
    origin: [{ boneId: 'columna', label: 'Querfortsätze C1–C4', point: [0.04, 3.1, -0.08] }],
    insertion: [{ boneId: 'scapula', label: 'Angulus superior', point: [0.13, 2.89, -0.17] }],
  },
  serratus_anterior: {
    origin: [{ boneId: 'costae', label: 'Rippen 1–9 (seitlich)', point: [0.26, 2.6, 0.0], radius: 0.12 }],
    insertion: [{ boneId: 'scapula', label: 'Margo medialis (Innenseite)', point: [0.14, 2.72, -0.19], radius: 0.1 }],
  },
  pectoralis_minor: {
    origin: [{ boneId: 'costae', label: 'Rippen 3–5', point: [0.22, 2.7, 0.1] }],
    insertion: [{ boneId: 'scapula', label: 'Processus coracoideus', point: [0.29, 2.86, -0.03] }],
  },
  obliquus_externus: {
    origin: [{ boneId: 'costae', label: 'Rippen 5–12 (außen)', point: [0.25, 2.35, 0.0], radius: 0.12 }],
    insertion: [{ boneId: 'pelvis', label: 'Crista iliaca', point: [0.27, 2.08, -0.06], radius: 0.09 }],
  },
  sternocleidomastoideus: {
    origin: [
      { boneId: 'sternum', label: 'Manubrium sterni', point: [0.04, 2.84, 0.1] },
      { boneId: 'clavicula', label: 'Mediales Drittel', point: [0.11, 2.87, 0.05] },
    ],
    insertion: [{ boneId: 'cranium', label: 'Processus mastoideus', point: [0.08, 3.13, -0.02] }],
  },
  iliopsoas: {
    origin: [
      { boneId: 'columna', label: 'Th12–L5 (Wirbelkörper)', point: [0.0, 2.2, -0.05], radius: 0.1 },
      { boneId: 'pelvis', label: 'Fossa iliaca', point: [0.2, 1.98, -0.04], radius: 0.09 },
    ],
    insertion: [{ boneId: 'femur', label: 'Trochanter minor', point: [0.2, 1.72, -0.08] }],
  },
  gluteus_maximus: {
    origin: [{ boneId: 'pelvis', label: 'Os sacrum und Darmbeinschaufel (hinten)', point: [0.12, 1.92, -0.2], radius: 0.12 }],
    insertion: [{ boneId: 'femur', label: 'Tuberositas glutea', point: [0.26, 1.62, -0.09], radius: 0.08 }],
  },
  gluteus_medius: {
    origin: [{ boneId: 'pelvis', label: 'Außenfläche der Darmbeinschaufel', point: [0.24, 2.01, -0.06], radius: 0.1 }],
    insertion: [{ boneId: 'femur', label: 'Trochanter major', point: [0.3, 1.8, -0.06] }],
  },
  gluteus_minimus: {
    origin: [{ boneId: 'pelvis', label: 'Außenfläche der Darmbeinschaufel (unten)', point: [0.22, 1.9, -0.05], radius: 0.09 }],
    insertion: [{ boneId: 'femur', label: 'Trochanter major (vorn)', point: [0.3, 1.78, -0.03] }],
  },
  tensor_fasciae_latae: {
    origin: [{ boneId: 'pelvis', label: 'Spina iliaca anterior superior', point: [0.27, 2.02, 0.05] }],
    insertion: [{ boneId: 'tibia', label: 'Tuberculum Gerdy (über den Tractus iliotibialis)', point: [0.21, 0.88, 0.0] }],
  },
  quadriceps: {
    origin: [
      { boneId: 'pelvis', label: 'Spina iliaca anterior inferior (M. rectus femoris)', point: [0.25, 1.95, 0.03] },
      { boneId: 'femur', label: 'Vorder- und Seitenfläche des Schafts (Mm. vasti)', point: [0.2, 1.45, 0.0], radius: 0.12 },
    ],
    insertion: [
      { boneId: 'patella', label: 'Basis patellae', point: [0.15, 0.96, 0.03] },
      { boneId: 'tibia', label: 'Tuberositas tibiae (über das Lig. patellae)', point: [0.14, 0.82, 0.01] },
    ],
  },
  sartorius: {
    origin: [{ boneId: 'pelvis', label: 'Spina iliaca anterior superior', point: [0.26, 2.02, 0.05] }],
    insertion: [{ boneId: 'tibia', label: 'Pes anserinus (mediale Schienbeinfläche)', point: [0.1, 0.84, -0.01] }],
  },
  hamstrings: {
    origin: [{ boneId: 'pelvis', label: 'Tuber ischiadicum', point: [0.16, 1.72, -0.13] }],
    insertion: [
      { boneId: 'tibia', label: 'Mediale und laterale Kondyle', point: [0.12, 0.86, -0.06] },
      { boneId: 'fibula', label: 'Caput fibulae', point: [0.23, 0.86, -0.09] },
    ],
  },
  adduktoren: {
    origin: [{ boneId: 'pelvis', label: 'Ramus inferior ossis pubis', point: [0.05, 1.76, 0.01], radius: 0.08 }],
    insertion: [{ boneId: 'femur', label: 'Linea aspera', point: [0.21, 1.39, -0.06], radius: 0.12 }],
  },
  gastrocnemius: {
    origin: [{ boneId: 'femur', label: 'Epicondylus medialis und lateralis (hinten)', point: [0.15, 0.95, -0.09] }],
    insertion: [{ boneId: 'tarsi', label: 'Tuber calcanei (Achillessehne)', point: [0.12, 0.05, -0.15] }],
  },
  soleus: {
    origin: [
      { boneId: 'tibia', label: 'Linea musculi solei', point: [0.15, 0.74, -0.08] },
      { boneId: 'fibula', label: 'Caput und proximaler Schaft', point: [0.23, 0.8, -0.09] },
    ],
    insertion: [{ boneId: 'tarsi', label: 'Tuber calcanei (Achillessehne)', point: [0.12, 0.05, -0.15] }],
  },
  tibialis_anterior: {
    origin: [{ boneId: 'tibia', label: 'Laterale Fläche des Schienbeins', point: [0.2, 0.7, 0.0], radius: 0.1 }],
    insertion: [{ boneId: 'tarsi', label: 'Os cuneiforme mediale', point: [0.14, 0.07, 0.02] }],
  },
  flexores_antebrachii: {
    origin: [{ boneId: 'humerus', label: 'Epicondylus medialis', point: [0.44, 2.28, -0.07] }],
    insertion: [{ boneId: 'phalanges_manus', label: 'Fingerglieder (palmar)', point: [0.64, 1.55, 0.1], radius: 0.1 }],
  },
  extensores_antebrachii: {
    origin: [{ boneId: 'humerus', label: 'Epicondylus lateralis', point: [0.49, 2.28, -0.07] }],
    insertion: [{ boneId: 'phalanges_manus', label: 'Fingerglieder (dorsal)', point: [0.62, 1.57, 0.08], radius: 0.1 }],
  },
  erector_spinae: {
    origin: [{ boneId: 'pelvis', label: 'Os sacrum und Crista iliaca (hinten)', point: [0.06, 1.95, -0.21], radius: 0.1 }],
    insertion: [
      { boneId: 'costae', label: 'Anguli costarum', point: [0.14, 2.6, -0.2], radius: 0.12 },
      { boneId: 'cranium', label: 'Os occipitale', point: [0.05, 3.2, -0.19] },
    ],
  },
  subclavius: {
    origin: [{ boneId: 'costae', label: 'Erste Rippe (Knorpel-Knochen-Grenze)', point: [0.09, 2.85, 0.04] }],
    insertion: [{ boneId: 'clavicula', label: 'Unterseite (Sulcus musculi subclavii)', point: [0.2, 2.86, 0.0] }],
  },
  serratus_posterior: {
    origin: [
      { boneId: 'columna', label: 'Dornfortsätze C6–Th3 (oberer Anteil)', point: [0.0, 2.85, -0.2] },
      { boneId: 'columna', label: 'Dornfortsätze Th11–L2 (unterer Anteil)', point: [0.0, 2.3, -0.2] },
    ],
    insertion: [
      { boneId: 'costae', label: 'Rippen 2–5 (Anguli)', point: [0.18, 2.75, -0.2] },
      { boneId: 'costae', label: 'Rippen 9–12 (Anguli)', point: [0.17, 2.31, -0.16] },
    ],
  },
  splenius: {
    origin: [{ boneId: 'columna', label: 'Dornfortsätze C3–Th3', point: [0.0, 3.0, -0.12], radius: 0.1 }],
    insertion: [{ boneId: 'cranium', label: 'Linea nuchalis superior und Processus mastoideus', point: [0.08, 3.19, -0.12] }],
  },
  semispinalis: {
    origin: [{ boneId: 'columna', label: 'Querfortsätze Th1–Th10', point: [0.05, 2.7, -0.15], radius: 0.1 }],
    insertion: [{ boneId: 'cranium', label: 'Os occipitale (zwischen den Linea nuchalis)', point: [0.04, 3.18, -0.2] }],
  },
  scaleni: {
    origin: [{ boneId: 'columna', label: 'Querfortsätze C2–C7', point: [0.06, 3.0, -0.06], radius: 0.09 }],
    insertion: [{ boneId: 'costae', label: 'Erste und zweite Rippe', point: [0.1, 2.88, -0.01] }],
  },
  musculi_suboccipitales: {
    origin: [{ boneId: 'columna', label: 'Atlas und Axis (C1–C2)', point: [0.02, 3.15, -0.12] }],
    insertion: [{ boneId: 'cranium', label: 'Os occipitale (unterhalb der Linea nuchalis inferior)', point: [0.05, 3.17, -0.17] }],
  },
  musculi_praevertebrales: {
    origin: [{ boneId: 'columna', label: 'Halswirbel (Vorderseite, Querfortsätze)', point: [0.04, 3.0, -0.06], radius: 0.09 }],
    insertion: [{ boneId: 'cranium', label: 'Pars basilaris ossis occipitalis', point: [0.03, 3.1, -0.03] }],
  },
  rotatores_coxae: {
    origin: [{ boneId: 'pelvis', label: 'Os sacrum, Os ischii (Außenfläche)', point: [0.1, 1.78, -0.15], radius: 0.1 }],
    insertion: [{ boneId: 'femur', label: 'Fossa trochanterica und Trochanter major', point: [0.27, 1.78, -0.07] }],
  },
  musculi_intercostales: {
    origin: [{ boneId: 'costae', label: 'Unterrand der oberen Rippe', point: [0.24, 2.55, 0.05], radius: 0.1 }],
    insertion: [{ boneId: 'costae', label: 'Oberrand der nächsttieferen Rippe', point: [0.24, 2.48, 0.05], radius: 0.1 }],
  },
  beckenboden: {
    origin: [{ boneId: 'pelvis', label: 'Os pubis (Schambein, Innenseite)', point: [0.04, 1.74, 0.04] }],
    insertion: [{ boneId: 'pelvis', label: 'Os coccygis und Os sacrum (Steißbein)', point: [0.0, 1.72, -0.17] }],
  },
  fibulares: {
    origin: [{ boneId: 'fibula', label: 'Laterale Fläche des Wadenbeins', point: [0.24, 0.55, -0.09], radius: 0.1 }],
    insertion: [{ boneId: 'metatarsi', label: 'Basis ossis metatarsalis V', point: [0.22, 0.05, 0.05] }],
  },
  extensores_cruris: {
    origin: [{ boneId: 'tibia', label: 'Laterale Fläche des Schienbeins', point: [0.18, 0.69, 0.0], radius: 0.1 }],
    insertion: [{ boneId: 'phalanges_pedis', label: 'Zehenglieder (Rückseite)', point: [0.18, 0.02, 0.18], radius: 0.09 }],
  },
  musculi_profundi_cruris: {
    origin: [{ boneId: 'tibia', label: 'Hinterfläche von Schien- und Wadenbein', point: [0.15, 0.6, -0.08], radius: 0.1 }],
    insertion: [{ boneId: 'tarsi', label: 'Os naviculare und Ossa cuneiformia', point: [0.1, 0.07, 0.0] }],
  },
  flexores_profundi_antebrachii: {
    origin: [
      { boneId: 'ulna', label: 'Vorderfläche der Elle', point: [0.5, 2.0, -0.04], radius: 0.09 },
      { boneId: 'radius', label: 'Vorderfläche der Speiche', point: [0.53, 1.99, -0.04] },
    ],
    insertion: [{ boneId: 'phalanges_manus', label: 'Fingerglieder (palmar)', point: [0.64, 1.52, 0.12], radius: 0.1 }],
  },
  extensores_profundi_antebrachii: {
    origin: [
      { boneId: 'ulna', label: 'Hinterfläche der Elle', point: [0.46, 2.03, -0.06], radius: 0.09 },
      { boneId: 'radius', label: 'Hinterfläche der Speiche', point: [0.53, 1.99, -0.04] },
    ],
    insertion: [{ boneId: 'phalanges_manus', label: 'Daumen- und Zeigefingerglieder (dorsal)', point: [0.62, 1.57, 0.08], radius: 0.1 }],
  },
  diaphragma: {
    origin: [
      { boneId: 'sternum', label: 'Processus xiphoideus', point: [0.0, 2.55, 0.17] },
      { boneId: 'costae', label: 'Untere sechs Rippen (innen)', point: [0.22, 2.3, 0.0], radius: 0.1 },
      { boneId: 'columna', label: 'Lendenwirbel L1–L3', point: [0.0, 2.2, -0.05] },
    ],
    insertion: [{ label: 'Centrum tendineum (Sehnenplatte, kein Knochenansatz)' }],
  },
}

export function getMuscleAttachments(id: string): MuscleAttachments | null {
  return muscleAttachments[id] ?? null
}
