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
import { BufferGeometry, Box3, Group, Mesh, MeshStandardMaterial, Scene } from 'three'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { structures } from '../src/data/structures.ts'

/** Zuordnung: Struktur-ID → FMA-Konzepte (Teile werden vereinigt) und auszuschließende Teile. */
const MAPPING: Record<
  string,
  { fma: string[]; exclude?: string[]; excludeFma?: string[]; source?: 'partof' | 'isa' }
> = {
  cranium: { fma: ['FMA46565'] }, // Schädel
  columna: { fma: ['FMA13478'], exclude: ['FJ3393'] }, // Wirbelsäule ohne Kreuzbein (gehört zum Becken)
  cor: { fma: ['FMA7088'] }, // Herz
  pulmo: { fma: ['FMA7309', 'FMA7310'] }, // rechte + linke Lunge (in BodyParts3D: Bronchial- und Gefäßbaum)
  pelvis: { fma: ['FMA16580'] }, // knöchernes Becken
  sternum: { fma: ['FMA7485'] }, // Brustbein
  costae: { fma: ['FMA7480'], excludeFma: ['FMA7485'] }, // Brustkorb ohne Brustbein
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
  cerebrum: { fma: ['FMA50801'] }, // Gehirn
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
  // Unterarm, Hand und Fuß (jeweils beide Körperseiten)
  flexores_antebrachii: {
    source: 'isa',
    fma: ['FMA38459', 'FMA38462', 'FMA38469', 'FMA38478', 'FMA38481', 'FMA38453', 'FMA38558', 'FMA38559'],
  },
  extensores_antebrachii: {
    source: 'isa',
    fma: [
      'FMA38485', 'FMA38494', 'FMA38497', 'FMA38500', 'FMA38503', 'FMA38506', 'FMA38512', 'FMA38515', 'FMA38518', 'FMA38521', 'FMA38524', 'FMA37704',
    ],
  },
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
}

function readSource(dir: string, partsPath: string): Source {
  const partsByConcept = new Map<string, string[]>()
  for (const line of readFileSync(partsPath, 'utf8').split(/\r?\n/).slice(1)) {
    const [concept, , file] = line.split('\t')
    if (!concept || !file) continue
    const list = partsByConcept.get(concept) ?? []
    list.push(file.trim())
    partsByConcept.set(concept, list)
  }
  return { dir, partsByConcept }
}

const sources: Record<'partof' | 'isa', Source | null> = {
  partof: readSource(objDir, partsFile),
  isa: isaObjDir && isaPartsFile ? readSource(isaObjDir, isaPartsFile) : null,
}

const loader = new OBJLoader()

/** Lädt alle OBJ-Teile einer Struktur und führt sie zu einer Geometrie zusammen. */
function loadStructureGeometry(id: string, source: Source): BufferGeometry {
  const { fma, exclude = [], excludeFma = [] } = MAPPING[id]
  const { dir, partsByConcept } = source
  const excluded = new Set([...exclude, ...excludeFma.flatMap((f) => partsByConcept.get(f) ?? [])])
  const files = [...new Set(fma.flatMap((f) => partsByConcept.get(f) ?? []))].filter((f) => !excluded.has(f))
  if (files.length === 0) throw new Error(`Keine Teile für ${id} gefunden`)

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
  const merged = mergeGeometries(geometries, false)
  // Gemeinsame Eckpunkte verschweißen, damit die Normalen glatt werden
  const welded = mergeVertices(merged, 1e-3)
  welded.computeVertexNormals()
  console.log(`  ${id}: ${files.length} Teile, ${welded.getAttribute('position').count} Eckpunkte`)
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
