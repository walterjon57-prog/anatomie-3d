/**
 * Baut public/models/bodyparts3d.glb aus den BodyParts3D-OBJ-Teilen.
 *
 * Vorbereitung (einmalig, siehe README der Quelle):
 *   - partof_BP3D_4.0_obj_99.zip entpacken (enthält FJxxxx.obj)
 *   - partof_element_parts.txt (Tabelle: Konzept-ID → Teil-IDs) danebenlegen
 *   Download: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
 *
 * Aufruf: npm run models:bodyparts3d -- <ordner-mit-obj> <partof_element_parts.txt> [<isa-ordner-mit-obj> <isa_element_parts.txt>]
 *
 * Die Muskeln (Eintrag `source: 'isa'` in MAPPING) stammen aus dem „isa“-Satz:
 *   isa_BP3D_4.0_obj_99.zip + isa_element_parts.txt (gleiche Download-Seite).
 *   Ohne die beiden letzten Argumente werden sie übersprungen.
 *
 * Pro Struktur entsteht ein Knoten (Name = Struktur-ID) mit einem zusammengeführten Mesh.
 * Lizenz: CC BY 4.0 – die Namensnennung steht in src/data/modelSource.ts.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BufferGeometry, Box3, Group, IcosahedronGeometry, Mesh, MeshStandardMaterial, Scene, Vector3 } from 'three'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js'
import { structures } from '../src/data/structures.ts'

/** Zuordnung: Struktur-ID → FMA-Konzepte (Teile werden vereinigt) und auszuschließende Teile. */
interface Mapping {
  fma: string[]
  /** Zusätzlich alle Konzepte, deren englischer Name passt (z. B. alle Bandscheiben). */
  namePattern?: RegExp
  exclude?: string[]
  excludeFma?: string[]
  /** Teile aller Konzepte, deren Name passt, ausschließen (damit sich Strukturen nicht überlagern). */
  excludeNamePattern?: RegExp
  source?: 'partof' | 'isa'
  /**
   * Statt der Teile selbst die konvexe Hülle je Gruppe (Liste von FMA-Konzepten) verwenden –
   * für Lungengewebe, das BodyParts3D nicht enthält (nur Bronchial-/Gefäßbaum).
   */
  hullGroups?: string[][]
  /** Faktor, um den die Hülle vom Schwerpunkt aus aufgeweitet wird (Baumspitzen liegen knapp unter der Pleura). */
  hullScale?: number
}

const MAPPING: Record<string, Mapping> = {
  cranium: { fma: ['FMA46565'] }, // Schädel
  columna: { fma: ['FMA13478'], exclude: ['FJ3393'], excludeNamePattern: /^intervertebral disk/ }, // Wirbelsäule ohne Kreuzbein (gehört zum Becken) und ohne Bandscheiben
  cor: { fma: ['FMA7088'] }, // Herz
  pulmo: { fma: ['FMA7309', 'FMA7310'] }, // rechte + linke Lunge (in BodyParts3D: Bronchial- und Gefäßbaum)
  pelvis: { fma: ['FMA16580'] }, // knöchernes Becken
  sternum: { fma: ['FMA7485'] }, // Brustbein
  costae: { fma: ['FMA7480'], excludeFma: ['FMA7485'], excludeNamePattern: /costal cartilage$/ }, // Brustkorb ohne Brustbein und ohne Rippenknorpel
  clavicula: { fma: ['FMA13322', 'FMA13323'] },
  scapula: { fma: ['FMA13395', 'FMA13396'] },
  humerus: { fma: ['FMA23130', 'FMA23131'] },
  radius: { fma: ['FMA23464', 'FMA23465'] },
  ulna: { fma: ['FMA23467', 'FMA23468'] },
  femur: { fma: ['FMA24474', 'FMA24475'] },
  tibia: { fma: ['FMA24477', 'FMA24478'] },
  fibula: { fma: ['FMA24480', 'FMA24481'] },
  pectoralis_major: { fma: ['FMA13373', 'FMA13374'] },
  diaphragma: { fma: ['FMA13295'] },
  aorta: { fma: ['FMA3734'] },
  trachea: { fma: ['FMA7394'] },
  oesophagus: { fma: ['FMA7131'] },
  gaster: { fma: ['FMA7148'] },
  hepar: { fma: ['FMA7197'] },
  pancreas: { fma: ['FMA7198'] },
  intestinum_tenue: { fma: ['FMA7200'] },
  intestinum_crassum: { fma: ['FMA7201'] },
  ren: { fma: ['FMA7204', 'FMA7205'] },
  vesica_urinaria: { fma: ['FMA15900'] },
  cerebrum: { fma: ['FMA50801'], excludeFma: ['FMA67944', 'FMA79876'] }, // Großhirn (Gehirn ohne Kleinhirn und Hirnstamm)
  // ── Gefäße (jede Datei gehört nur zu einer Struktur: Überschneidungen werden ausgeschlossen) ──
  vena_cava_superior: { fma: ['FMA4720'] },
  vena_cava_inferior: { fma: ['FMA10951'] },
  truncus_pulmonalis: { fma: ['FMA8612'] },
  arteriae_coronariae: { fma: ['FMA50039', 'FMA50040'] },
  arteria_carotis_communis: { fma: ['FMA3941', 'FMA4058'] }, // inkl. A. carotis interna
  arteria_subclavia: {
    fma: ['FMA3953', 'FMA4694'],
    excludeFma: ['FMA22691', 'FMA22692', 'FMA22733', 'FMA22734', 'FMA22797', 'FMA22798', 'FMA22696', 'FMA22697'],
  },
  arteriae_brachii: {
    fma: ['FMA22691', 'FMA22692', 'FMA22733', 'FMA22734', 'FMA22797', 'FMA22798', 'FMA22696', 'FMA22697'],
  },
  arteriae_iliacae: {
    fma: ['FMA14765', 'FMA14766', 'FMA18806', 'FMA18807', 'FMA18809', 'FMA18810'],
    excludeFma: ['FMA70249', 'FMA70250', 'FMA20796', 'FMA20797', 'FMA77380', 'FMA77381', 'FMA43896', 'FMA43897', 'FMA43898', 'FMA43899'],
  },
  arteriae_membri_inferioris: {
    fma: ['FMA70249', 'FMA70250', 'FMA20796', 'FMA20797', 'FMA77380', 'FMA77381', 'FMA43896', 'FMA43897', 'FMA43898', 'FMA43899'],
  },
  venae_iliacae: { fma: ['FMA21387', 'FMA21388', 'FMA18885', 'FMA18886', 'FMA18887', 'FMA18888'] },
  venae_colli: { fma: ['FMA4751', 'FMA4761', 'FMA4754', 'FMA4762', 'FMA4755', 'FMA4763'] }, // Vv. brachiocephalicae, jugulares internae, subclaviae
  vena_portae: { fma: ['FMA45628'] },
  vena_azygos: { fma: ['FMA4838', 'FMA4944'] },
  // ── Nervensystem ──
  medulla_spinalis: { fma: ['FMA7647'] },
  cerebellum: { fma: ['FMA67944'] },
  truncus_encephali: { fma: ['FMA79876'] },
  // ── Gelenke und Bänder (BodyParts3D enthält nur wenige Bänder und keine Gelenkkapseln) ──
  disci_intervertebrales: { fma: [], namePattern: /^intervertebral disk/ },
  cartilagines_costales: { fma: [], namePattern: /costal cartilage$/ },
  patella: { fma: ['FMA24486', 'FMA24487'] },
  retinaculum_flexorum: { fma: ['FMA40120', 'FMA40121'] },
  ligamentum_plantare_longum: { source: 'isa', fma: ['FMA44249', 'FMA44250'] },
  // Lungengewebe: vereinfachte Hülle um den Bronchial-/Gefäßbaum jeder Seite
  pulmo_gewebe: { fma: [], hullGroups: [['FMA7309'], ['FMA7310']], hullScale: 1.06 },
  // ── Muskeln (isa-Satz; die Konzepte enthalten jeweils beide Körperseiten) ──
  deltoideus: { source: 'isa', fma: ['FMA34676'] },
  trapezius: { source: 'isa', fma: ['FMA32529'] },
  biceps_brachii: { source: 'isa', fma: ['FMA37682', 'FMA37683'] },
  triceps_brachii: { source: 'isa', fma: ['FMA37692', 'FMA37693', 'FMA37694'] },
  brachialis: { source: 'isa', fma: ['FMA37667'] },
  rhomboidei: { source: 'isa', fma: ['FMA13379', 'FMA13380'] },
  serratus_anterior: { source: 'isa', fma: ['FMA13397'] },
  obliquus_externus: { source: 'isa', fma: ['FMA13335'] },
  rotatorenmanschette: { source: 'isa', fma: ['FMA9629', 'FMA32546', 'FMA32550', 'FMA13413'] },
  erector_spinae: { source: 'isa', fma: ['FMA77177', 'FMA77178', 'FMA77179'] },
  sternocleidomastoideus: { source: 'isa', fma: ['FMA13407'] },
  iliopsoas: { source: 'isa', fma: ['FMA18060', 'FMA22310'] },
  gluteus_maximus: { source: 'isa', fma: ['FMA22314'] },
  gluteus_medius: { source: 'isa', fma: ['FMA22315'] },
  quadriceps: { source: 'isa', fma: ['FMA22430', 'FMA22431', 'FMA22432', 'FMA22433'] },
  sartorius: { source: 'isa', fma: ['FMA22353'] },
  hamstrings: { source: 'isa', fma: ['FMA45887', 'FMA45890', 'FMA22357', 'FMA22438'] },
  adduktoren: { source: 'isa', fma: ['FMA22441', 'FMA22442', 'FMA22443', 'FMA43882', 'FMA22440'] },
  gastrocnemius: { source: 'isa', fma: ['FMA45956', 'FMA45959'] },
  soleus: { source: 'isa', fma: ['FMA22542'] },
  tibialis_anterior: { source: 'isa', fma: ['FMA22532'] },
  // Unterarm: oberflächliche und tiefe Schicht getrennt (jeweils beide Körperseiten)
  flexores_antebrachii: {
    source: 'isa',
    fma: ['FMA38459', 'FMA38462', 'FMA38469', 'FMA38558', 'FMA38559', 'FMA38615', 'FMA38616'], // FCR, Palmaris longus, FDS, Pronator teres, FCU
  },
  extensores_antebrachii: {
    source: 'isa',
    fma: ['FMA38485', 'FMA38494', 'FMA38497', 'FMA38500', 'FMA38503', 'FMA38506', 'FMA37704'], // Brachioradialis, ECRL/ECRB, ED, EDM, ECU, Anconeus
  },
  flexores_profundi_antebrachii: { source: 'isa', fma: ['FMA38478', 'FMA38481', 'FMA38453'] }, // FDP, FPL, Pronator quadratus
  extensores_profundi_antebrachii: { source: 'isa', fma: ['FMA38512', 'FMA38515', 'FMA38518', 'FMA38521', 'FMA38524'] }, // Supinator, APL, EPB, EPL, Extensor indicis
  // ── Tiefe Muskulatur (jeweils beide Körperseiten) ──
  pectoralis_minor: { source: 'isa', fma: ['FMA13109'] },
  subclavius: { source: 'isa', fma: ['FMA13410'] },
  levator_scapulae: { source: 'isa', fma: ['FMA32519'] },
  teres_major: { source: 'isa', fma: ['FMA32549'] },
  coracobrachialis: { source: 'isa', fma: ['FMA37664'] },
  musculi_intercostales: { source: 'isa', fma: ['FMA9756', 'FMA9757', 'FMA9758', 'FMA9760'] }, // äußere, innere, innerste + Transversus thoracis
  serratus_posterior: { source: 'isa', fma: ['FMA13400'] },
  splenius: { source: 'isa', fma: ['FMA77180'] },
  semispinalis: { source: 'isa', fma: ['FMA22823'] },
  musculi_breves_dorsi: {
    source: 'isa',
    fma: ['FMA23081', 'FMA22841', 'FMA22846', 'FMA71309', 'FMA71307', 'FMA22848', 'FMA22849', 'FMA22850', 'FMA22851', 'FMA71442', 'FMA71443', 'FMA71313', 'FMA71314'],
  }, // Rotatoren, Interspinales, Intertransversarii, Levatores costarum
  musculi_suboccipitales: { source: 'isa', fma: ['FMA32582'] },
  musculi_praevertebrales: { source: 'isa', fma: ['FMA32514', 'FMA46279'], exclude: ['FJ1431', 'FJ1431M'] }, // Longus colli/capitis, Recti capitis; ohne Psoas (gehört zu iliopsoas)
  scaleni: { source: 'isa', fma: ['FMA64829'] },
  musculi_infrahyoidei: { source: 'isa', fma: ['FMA13338'] },
  musculi_suprahyoidei: { source: 'isa', fma: ['FMA46290'] },
  rotatores_coxae: { source: 'isa', fma: ['FMA19082', 'FMA22319', 'FMA22298', 'FMA22299', 'FMA22321'] }, // Piriformis, Gemelli, Obturatoren, Quadratus femoris
  gluteus_minimus: { source: 'isa', fma: ['FMA22317'] },
  tensor_fasciae_latae: { source: 'isa', fma: ['FMA22423'] },
  beckenboden: { source: 'isa', fma: ['FMA19088', 'FMA19090', 'FMA19091', 'FMA19092'] }, // Coccygeus + Levator ani
  musculi_profundi_cruris: { source: 'isa', fma: ['FMA51099', 'FMA51071', 'FMA22593', 'FMA22590'] }, // Tibialis posterior, FDL, FHL, Popliteus
  fibulares: { source: 'isa', fma: ['FMA22539', 'FMA22540'] },
  extensores_cruris: { source: 'isa', fma: ['FMA22534', 'FMA22533', 'FMA22538'] }, // EDL, EHL, Fibularis tertius
  musculi_manus: {
    source: 'isa',
    fma: [
      'FMA37373', 'FMA37378', 'FMA37379', 'FMA37382', 'FMA37383', 'FMA37384', 'FMA46119', 'FMA46120', 'FMA71318', 'FMA71319', 'FMA71320',
    ],
  },
  musculi_pedis: { source: 'isa', fma: ['FMA65046', 'FMA51141'] }, // kurze Fußsohlenmuskeln + M. extensor hallucis brevis
  carpi_manus: {
    fma: [
      'FMA24435', 'FMA24436', 'FMA24437', 'FMA24438', 'FMA24439', 'FMA24440', 'FMA24441', 'FMA24442', 'FMA24443', 'FMA24444', 'FMA24446', 'FMA24447', 'FMA24448', 'FMA24449', 'FMA23725', 'FMA24445',
    ],
  }, // Handwurzel (beide Seiten)
  metacarpi: {
    fma: [
      'FMA24464', 'FMA24465', 'FMA24466', 'FMA24467', 'FMA24468', 'FMA24469', 'FMA24470', 'FMA24471', 'FMA24472', 'FMA24473',
    ],
  }, // Mittelhand (beide Seiten)
  phalanges_manus: {
    fma: [
      'FMA24450', 'FMA24451', 'FMA24452', 'FMA24453', 'FMA24454', 'FMA65470', 'FMA71915', 'FMA71908', 'FMA71916', 'FMA66791', 'FMA24455', 'FMA24456', 'FMA24457', 'FMA24458', 'FMA23938', 'FMA23940', 'FMA23942', 'FMA23944', 'FMA24459', 'FMA24460', 'FMA24461', 'FMA24462', 'FMA24463', 'FMA23951', 'FMA23953', 'FMA23955', 'FMA23957', 'FMA23959',
    ],
  }, // Fingerglieder (beide Seiten)
  tarsi: {
    fma: [
      'FMA24482', 'FMA24483', 'FMA24497', 'FMA24498', 'FMA24500', 'FMA24501', 'FMA24521', 'FMA24522', 'FMA24523', 'FMA24524', 'FMA24525', 'FMA24526', 'FMA24528', 'FMA24529',
    ],
  }, // Fußwurzel (beide Seiten)
  metatarsi: {
    fma: [
      'FMA24507', 'FMA24508', 'FMA24509', 'FMA24510', 'FMA24511', 'FMA24512', 'FMA24513', 'FMA24514', 'FMA24515', 'FMA24516',
    ],
  }, // Mittelfuß (beide Seiten)
  phalanges_pedis: {
    fma: [
      'FMA43253', 'FMA43254', 'FMA32634', 'FMA32635', 'FMA32636', 'FMA32637', 'FMA32638', 'FMA32639', 'FMA32640', 'FMA32641', 'FMA32642', 'FMA32643', 'FMA32644', 'FMA32645', 'FMA32646', 'FMA32647', 'FMA230986', 'FMA230988', 'FMA32650', 'FMA32651', 'FMA32652', 'FMA32653', 'FMA32654', 'FMA32655', 'FMA32656', 'FMA32657', 'FMA32658', 'FMA32659',
    ],
  }, // Zehenglieder (beide Seiten)
}

/** Zielhöhe der Szene – passt zu den Platzhaltern (Fuß ≈ 0, Scheitel ≈ 3,5). */
const TARGET_HEIGHT = 3.5

// Node hat keinen FileReader; der GLTFExporter braucht ihn für das Binärformat.
class NodeFileReader {
  result: ArrayBuffer | string | null = null
  onloadend: (() => void) | null = null
  readAsArrayBuffer(blob: Blob) {
    void blob.arrayBuffer().then((buffer) => {
      this.result = buffer
      this.onloadend?.()
    })
  }
  readAsDataURL(blob: Blob) {
    void blob.arrayBuffer().then((buffer) => {
      this.result = `data:${blob.type || 'application/octet-stream'};base64,${Buffer.from(buffer).toString('base64')}`
      this.onloadend?.()
    })
  }
}
;(globalThis as Record<string, unknown>).FileReader ??= NodeFileReader

const [objDir, partsFile, isaObjDir, isaPartsFile] = process.argv.slice(2)
if (!objDir || !partsFile) {
  console.error(
    'Aufruf: npm run models:bodyparts3d -- <ordner-mit-obj> <partof_element_parts.txt> [<isa-ordner-mit-obj> <isa_element_parts.txt>]',
  )
  process.exit(1)
}

interface Source {
  dir: string
  /** FMA-ID → Liste der Teil-Dateien */
  partsByConcept: Map<string, string[]>
  /** FMA-ID → englischer Name */
  names: Map<string, string>
}

function readSource(dir: string, partsPath: string): Source {
  const partsByConcept = new Map<string, string[]>()
  const names = new Map<string, string>()
  for (const line of readFileSync(partsPath, 'utf8').split(/\r?\n/).slice(1)) {
    const [concept, name, file] = line.split('\t')
    if (!concept || !file) continue
    names.set(concept, name)
    const list = partsByConcept.get(concept) ?? []
    list.push(file.trim())
    partsByConcept.set(concept, list)
  }
  return { dir, partsByConcept, names }
}

const sources: Record<'partof' | 'isa', Source | null> = {
  partof: readSource(objDir, partsFile),
  isa: isaObjDir && isaPartsFile ? readSource(isaObjDir, isaPartsFile) : null,
}

const loader = new OBJLoader()

/** Alle Konzepte, deren Name zum Muster passt. */
function conceptsByName(source: Source, pattern: RegExp): string[] {
  return [...source.names].filter(([, name]) => pattern.test(name)).map(([concept]) => concept)
}

/** Dateien einer Konzeptliste (ohne Duplikate). */
function filesOf(source: Source, concepts: string[]): string[] {
  return [...new Set(concepts.flatMap((f) => source.partsByConcept.get(f) ?? []))]
}

/** Liest OBJ-Dateien und führt sie zu einer Geometrie (ohne Normalen/UVs) zusammen. */
function loadMerged(dir: string, files: string[]): BufferGeometry {
  const geometries: BufferGeometry[] = []
  for (const file of files) {
    const obj = loader.parse(readFileSync(join(dir, `${file}.obj`), 'utf8'))
    obj.traverse((child) => {
      if (!(child instanceof Mesh)) return
      const g = (child.geometry as BufferGeometry).clone()
      g.deleteAttribute('normal')
      g.deleteAttribute('uv')
      geometries.push(g)
    })
  }
  return mergeGeometries(geometries, false)
}

/**
 * Glatte Hülle um alle Eckpunkte: Die konvexe Hülle wird vom Schwerpunkt aus auf eine fein
 * unterteilte Kugel projiziert, die Radien werden geglättet und um `scale` aufgeweitet.
 */
function convexHull(geometry: BufferGeometry, scale: number): BufferGeometry {
  const position = geometry.getAttribute('position')
  const points: Vector3[] = []
  const center = new Vector3()
  for (let i = 0; i < position.count; i++) {
    const p = new Vector3().fromBufferAttribute(position, i)
    points.push(p)
    center.add(p)
  }
  center.divideScalar(points.length)

  // Flächenebenen der Hülle: Normale n, Abstand h vom Schwerpunkt
  const hull = new ConvexGeometry(points).toNonIndexed()
  const hp = hull.getAttribute('position')
  const planes: { n: Vector3; h: number }[] = []
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()]
  for (let i = 0; i < hp.count; i += 3) {
    a.fromBufferAttribute(hp, i)
    b.fromBufferAttribute(hp, i + 1)
    c.fromBufferAttribute(hp, i + 2)
    const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a)).normalize()
    planes.push({ n, h: n.dot(a.clone().sub(center)) })
  }

  // Feine Kugel, Radius je Richtung = Abstand zur Hülle
  const sphere = mergeVertices(new IcosahedronGeometry(1, 24))
  const sp = sphere.getAttribute('position')
  const radius = new Float32Array(sp.count)
  const dir = new Vector3()
  for (let i = 0; i < sp.count; i++) {
    dir.fromBufferAttribute(sp, i)
    let r = Infinity
    for (const { n, h } of planes) {
      const d = n.dot(dir)
      if (d > 1e-6) r = Math.min(r, h / d)
    }
    radius[i] = r
  }

  // Radien über die Nachbarn glätten (rundet Kanten der Hülle ab)
  const index = sphere.getIndex()!
  const neighbors: Set<number>[] = Array.from({ length: sp.count }, () => new Set<number>())
  for (let i = 0; i < index.count; i += 3) {
    const t = [index.getX(i), index.getX(i + 1), index.getX(i + 2)]
    for (const u of t) for (const v of t) if (u !== v) neighbors[u].add(v)
  }
  let current = radius
  for (let pass = 0; pass < 40; pass++) {
    const next = new Float32Array(current.length)
    for (let i = 0; i < current.length; i++) {
      let sum = 0
      for (const j of neighbors[i]) sum += current[j]
      next[i] = 0.5 * current[i] + (0.5 * sum) / neighbors[i].size
    }
    current = next
  }

  const out = sphere.clone()
  const op = out.getAttribute('position')
  for (let i = 0; i < op.count; i++) {
    dir.fromBufferAttribute(sp, i).multiplyScalar(current[i] * scale).add(center)
    op.setXYZ(i, dir.x, dir.y, dir.z)
  }
  out.deleteAttribute('normal')
  out.deleteAttribute('uv')
  return out
}

/** Lädt alle OBJ-Teile einer Struktur und führt sie zu einer Geometrie zusammen. */
function loadStructureGeometry(id: string, source: Source): BufferGeometry {
  const { fma, namePattern, exclude = [], excludeFma = [], excludeNamePattern, hullGroups, hullScale = 1 } = MAPPING[id]
  const excluded = new Set([
    ...exclude,
    ...filesOf(source, excludeFma),
    ...(excludeNamePattern ? filesOf(source, conceptsByName(source, excludeNamePattern)) : []),
  ])

  let merged: BufferGeometry
  let count: number
  if (hullGroups) {
    merged = mergeGeometries(
      hullGroups.map((group) => convexHull(loadMerged(source.dir, filesOf(source, group)), hullScale)),
      false,
    )
    count = hullGroups.length
  } else {
    const concepts = [...fma, ...(namePattern ? conceptsByName(source, namePattern) : [])]
    const files = filesOf(source, concepts).filter((f) => !excluded.has(f))
    if (files.length === 0) throw new Error(`Keine Teile für ${id} gefunden`)
    merged = loadMerged(source.dir, files)
    count = files.length
  }
  // Gemeinsame Eckpunkte verschweißen, damit die Normalen glatt werden
  const welded = mergeVertices(merged, 1e-3)
  welded.computeVertexNormals()
  console.log(`  ${id}: ${count} Teile, ${welded.getAttribute('position').count} Eckpunkte`)
  return welded
}

// 1) Alle Strukturen laden
const geometries = new Map<string, BufferGeometry>()
for (const s of structures) {
  const mapping = MAPPING[s.id]
  const source = mapping ? sources[mapping.source ?? 'partof'] : null
  if (mapping && source) geometries.set(s.id, loadStructureGeometry(s.id, source))
  else if (mapping) console.warn(`  ${s.id}: isa-Satz nicht angegeben – übersprungen`)
  else console.warn(`  ${s.id}: keine Zuordnung – bleibt Platzhalter`)
}

// 2) Ausrichten: BodyParts3D hat Z oben und „vorn“ bei −Y (Herz liegt vor der Wirbelsäule),
//    die Szene Y oben und vorn bei +Z. Das ist eine Drehung um −90° um die X-Achse
//    (reine Drehung, links/rechts bleiben erhalten: Herz liegt links = +X).
//    Danach gemeinsam skalieren (Maßstab und Lage bleiben zwischen den Strukturen erhalten).
for (const g of geometries.values()) g.rotateX(-Math.PI / 2)
const bounds = new Box3()
for (const g of geometries.values()) {
  g.computeBoundingBox()
  bounds.union(g.boundingBox!)
}
const scale = TARGET_HEIGHT / (bounds.max.y - bounds.min.y)
const cx = (bounds.max.x + bounds.min.x) / 2
const cz = (bounds.max.z + bounds.min.z) / 2
for (const g of geometries.values()) {
  g.translate(-cx, -bounds.min.y, -cz)
  g.scale(scale, scale, scale)
}

// 3) Szene bauen und als GLB schreiben
const scene = new Scene()
for (const s of structures) {
  const geometry = geometries.get(s.id)
  if (!geometry) continue
  const group = new Group()
  group.name = s.modelNode ?? s.id
  const mesh = new Mesh(geometry, new MeshStandardMaterial({ color: s.color, roughness: 0.55 }))
  mesh.name = `${group.name}_mesh`
  group.add(mesh)
  scene.add(group)
}

const result = await new GLTFExporter().parseAsync(scene, { binary: true })
const outDir = new URL('../public/models/', import.meta.url)
mkdirSync(outDir, { recursive: true })
const outFile = new URL('bodyparts3d.glb', outDir)
writeFileSync(outFile, Buffer.from(result as ArrayBuffer))
console.log(`GLB geschrieben: ${fileURLToPath(outFile)} (${((result as ArrayBuffer).byteLength / 1e6).toFixed(1)} MB)`)
