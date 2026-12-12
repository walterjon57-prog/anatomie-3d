import type { AnatomyStructure, PrimitiveMesh } from '../types/anatomy'
import { modelOnlyStructures } from './structuresModelOnly.ts'

/** Wirbelsäule aus gestapelten Wirbelkörpern erzeugen. */
function buildSpine(): PrimitiveMesh[] {
  const vertebrae: PrimitiveMesh[] = []
  const count = 20
  for (let i = 0; i < count; i++) {
    const y = 0.15 + i * 0.13
    // leichte S-Kurve nach hinten/vorne
    const z = -0.32 + Math.sin((i / count) * Math.PI * 2) * 0.05
    const radius = 0.078 - i * 0.002
    vertebrae.push({ shape: 'cylinder', args: [radius, radius, 0.09, 16], position: [0, y, z] })
  }
  return vertebrae
}

/** Schneller Zugriff auf eine Struktur über ihre ID. */
export function getStructure(id: string): AnatomyStructure | undefined {
  return structures.find((s) => s.id === id)
}

/** Platzhalter-Strukturen. Werden später durch echte Modelle ersetzt. */
export const structures: AnatomyStructure[] = [
  {
    id: 'cranium',
    name: 'Schädel',
    latinName: 'Cranium',
    system: 'Skelettsystem',
    description:
      'Der Schädel schützt das Gehirn und die Sinnesorgane. Er besteht aus dem Hirnschädel (Neurocranium) und dem Gesichtsschädel (Viscerocranium).',
    facts: [
      'Besteht beim Erwachsenen aus 22 Knochen (ohne Gehörknöchelchen).',
      'Die Knochen des Hirnschädels sind über Nähte (Suturen) fest verbunden.',
      'Einziger frei beweglicher Schädelknochen ist der Unterkiefer (Mandibula).',
    ],
    color: '#e8dcc4',
    placeholderMeshes: [
      { shape: 'sphere', args: [0.42, 32, 32], position: [0, 3.05, 0], scale: [0.9, 1, 1.05] },
      { shape: 'box', args: [0.4, 0.18, 0.35], position: [0, 2.68, 0.12] },
    ],
  },
  {
    id: 'columna',
    name: 'Wirbelsäule',
    latinName: 'Columna vertebralis',
    system: 'Skelettsystem',
    description:
      'Die Wirbelsäule ist die zentrale Stützachse des Körpers. Sie trägt den Kopf, ermöglicht Beweglichkeit des Rumpfes und schützt das Rückenmark.',
    facts: [
      'Besteht aus 33–34 Wirbeln: 7 Hals-, 12 Brust-, 5 Lenden-, Kreuz- und Steißbeinwirbel.',
      'Die doppelte S-Form federt Stöße beim Gehen ab.',
      'Zwischen den Wirbelkörpern liegen Bandscheiben (Disci intervertebrales).',
    ],
    color: '#ddd0b3',
    placeholderMeshes: buildSpine(),
  },
  {
    id: 'cor',
    name: 'Herz',
    latinName: 'Cor',
    system: 'Herz-Kreislauf-System',
    description:
      'Das Herz ist ein muskuläres Hohlorgan, das als Pumpe das Blut durch den Körper- und Lungenkreislauf treibt.',
    facts: [
      'Schlägt in Ruhe etwa 60–80-mal pro Minute.',
      'Pumpt pro Minute rund 5 Liter Blut.',
      'Liegt im Mediastinum, etwa zwei Drittel links der Körpermittellinie.',
    ],
    color: '#c0392b',
    placeholderMeshes: [
      { shape: 'sphere', args: [0.2, 32, 32], position: [0.08, 1.75, 0.08], scale: [1, 1.2, 0.9], rotation: [0, 0, 0.5] },
    ],
  },
  {
    id: 'pulmo',
    name: 'Lunge',
    latinName: 'Pulmo',
    system: 'Atmungssystem',
    description:
      'Die Lunge dient dem Gasaustausch: Sauerstoff gelangt ins Blut, Kohlendioxid wird abgegeben. Sie besteht aus einem rechten und einem linken Lungenflügel.',
    facts: [
      'Der rechte Lungenflügel hat drei, der linke nur zwei Lappen.',
      'Rund 300 Millionen Lungenbläschen (Alveolen) bilden die Austauschfläche.',
      'Die Gasaustauschfläche beträgt etwa 100 m².',
    ],
    color: '#e6a1a1',
    placeholderMeshes: [
      { shape: 'capsule', args: [0.22, 0.45, 8, 24], position: [-0.34, 1.85, 0.02], scale: [1, 1, 0.85] },
      { shape: 'capsule', args: [0.2, 0.42, 8, 24], position: [0.36, 1.88, 0.02], scale: [1, 1, 0.85] },
    ],
  },
  {
    id: 'pelvis',
    name: 'Becken',
    latinName: 'Pelvis',
    system: 'Skelettsystem',
    description:
      'Das Becken verbindet die Wirbelsäule mit den Beinen und trägt das Gewicht des Oberkörpers. Es schützt außerdem die Beckenorgane.',
    facts: [
      'Gebildet aus den beiden Hüftbeinen, dem Kreuzbein und dem Steißbein.',
      'Das weibliche Becken ist meist breiter und flacher als das männliche.',
      'Im Hüftgelenk artikuliert der Oberschenkelkopf mit der Hüftpfanne (Acetabulum).',
    ],
    color: '#d8c9a8',
    placeholderMeshes: [
      { shape: 'torus', args: [0.38, 0.1, 16, 40], position: [0, 0.05, -0.12], rotation: [Math.PI / 2.4, 0, 0], scale: [1.25, 1, 1] },
    ],
  },
  ...modelOnlyStructures,
]

/** Strukturen, die im Quiz vorkommen (ohne reine Erkunden-Schichten wie die tiefen Muskeln). */
export const quizStructures: AnatomyStructure[] = structures.filter((s) => !s.exploreOnly)

/** IDs, die beim Start im Erkunden-Modus ausgeblendet sind. */
export const initiallyHiddenIds: ReadonlySet<string> = new Set(
  structures.filter((s) => s.exploreOnly).map((s) => s.id),
)
