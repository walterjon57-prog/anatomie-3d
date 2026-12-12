import type { AnatomyStructure } from '../types/anatomy'
import { getStructure } from './structures'

/** Ein Schritt eines Lernpfads: eine Struktur plus ein erklärender Satz zum Zusammenhang. */
export interface PathStep {
  structureId: string
  text: string
}

/** Geführte Tour durch zusammengehörige Strukturen. */
export interface LearningPath {
  id: string
  title: string
  summary: string
  steps: PathStep[]
}

export const learningPaths: LearningPath[] = [
  {
    id: 'herz_kreislauf',
    title: 'Herz und Kreislauf',
    summary: 'Vom Herzen über die großen Gefäße bis zur Lunge.',
    steps: [
      { structureId: 'cor', text: 'Das Herz ist die Pumpe des Kreislaufs und liegt im Brustkorb zwischen den Lungenflügeln.' },
      { structureId: 'arteriae_coronariae', text: 'Die Herzkranzarterien liegen dem Herzen auf und versorgen den Herzmuskel selbst mit Blut.' },
      { structureId: 'aorta', text: 'Die Aorta führt das sauerstoffreiche Blut aus der linken Herzkammer in den Körperkreislauf.' },
      { structureId: 'vena_cava_superior', text: 'Die obere Hohlvene sammelt das Blut aus Kopf, Hals und Armen und führt es zum rechten Vorhof.' },
      { structureId: 'vena_cava_inferior', text: 'Die untere Hohlvene bringt das Blut aus Rumpf und Beinen zurück zum Herzen.' },
      { structureId: 'truncus_pulmonalis', text: 'Der Lungenarterienstamm leitet das sauerstoffarme Blut aus der rechten Kammer zur Lunge.' },
      { structureId: 'pulmo', text: 'In der Lunge nimmt das Blut Sauerstoff auf und gibt Kohlendioxid ab, dann kehrt es zum Herzen zurück.' },
    ],
  },
  {
    id: 'atmung',
    title: 'Atmung',
    summary: 'Luftweg, Lunge und die Strukturen, die den Brustkorb bewegen.',
    steps: [
      { structureId: 'trachea', text: 'Die Luftröhre leitet die Atemluft vom Kehlkopf zu den beiden Hauptbronchien.' },
      { structureId: 'pulmo', text: 'Die Lungen bestehen aus dem Bronchialbaum, in dem sich die Atemwege immer weiter verzweigen.' },
      { structureId: 'costae', text: 'Die Rippen bilden mit Brustbein und Brustwirbelsäule den Brustkorb, der die Lunge schützt.' },
      { structureId: 'musculi_intercostales', text: 'Die Zwischenrippenmuskeln heben und senken die Rippen und unterstützen so die Atmung.' },
      { structureId: 'diaphragma', text: 'Das Zwerchfell ist der wichtigste Atemmuskel: Beim Einatmen zieht es sich zusammen und flacht ab.' },
    ],
  },
  {
    id: 'schulter_arm',
    title: 'Schulter und Arm',
    summary: 'Knochen und Muskeln vom Schultergürtel bis zum Unterarm.',
    steps: [
      { structureId: 'clavicula', text: 'Das Schlüsselbein verbindet den Arm mit dem Brustbein und hält die Schulter auf Abstand zum Rumpf.' },
      { structureId: 'scapula', text: 'Das Schulterblatt liegt dem Rücken auf und bildet mit dem Oberarm das Schultergelenk.' },
      { structureId: 'humerus', text: 'Der Oberarmknochen sitzt mit seinem Kopf in der Gelenkpfanne des Schulterblatts.' },
      { structureId: 'deltoideus', text: 'Der Deltamuskel umhüllt das Schultergelenk und hebt den Arm zur Seite.' },
      { structureId: 'rotatorenmanschette', text: 'Die Rotatorenmanschette hält den Oberarmkopf in der Pfanne und dreht den Arm.' },
      { structureId: 'biceps_brachii', text: 'Der zweiköpfige Oberarmmuskel beugt den Ellenbogen und dreht den Unterarm nach außen.' },
      { structureId: 'triceps_brachii', text: 'Der dreiköpfige Oberarmmuskel ist der Gegenspieler und streckt den Ellenbogen.' },
      { structureId: 'radius', text: 'Die Speiche liegt auf der Daumenseite des Unterarms und dreht sich bei der Unterarmdrehung um die Elle.' },
      { structureId: 'ulna', text: 'Die Elle liegt auf der Kleinfingerseite und bildet mit dem Oberarm das Ellenbogengelenk.' },
    ],
  },
  {
    id: 'wirbelsaeule',
    title: 'Wirbelsäule und Rücken',
    summary: 'Von der Säule über die Bandscheiben und das Rückenmark bis zur Rückenmuskulatur.',
    steps: [
      { structureId: 'columna', text: 'Die Wirbelsäule trägt den Körper, ist doppelt S-förmig geschwungen und schützt das Rückenmark.' },
      { structureId: 'disci_intervertebrales', text: 'Die Bandscheiben liegen zwischen den Wirbelkörpern und wirken als Stoßdämpfer.' },
      { structureId: 'medulla_spinalis', text: 'Das Rückenmark verläuft im Wirbelkanal und leitet Signale zwischen Gehirn und Körper.' },
      { structureId: 'erector_spinae', text: 'Der Rückenstrecker richtet die Wirbelsäule auf und hält den Rumpf aufrecht.' },
      { structureId: 'trapezius', text: 'Der Kapuzenmuskel liegt oberflächlich auf dem oberen Rücken und bewegt Schulterblatt und Kopf.' },
    ],
  },
  {
    id: 'verdauung',
    title: 'Verdauung',
    summary: 'Der Weg der Nahrung von der Speiseröhre bis zum Dickdarm.',
    steps: [
      { structureId: 'oesophagus', text: 'Die Speiseröhre transportiert den Speisebrei durch den Brustkorb zum Magen.' },
      { structureId: 'gaster', text: 'Im Magen wird die Nahrung durchmischt und mit Magensäure und Enzymen angedaut.' },
      { structureId: 'hepar', text: 'Die Leber ist die zentrale Stoffwechseldrüse und bildet Galle für die Fettverdauung.' },
      { structureId: 'pancreas', text: 'Die Bauchspeicheldrüse gibt Verdauungsenzyme in den Dünndarm ab und bildet Insulin.' },
      { structureId: 'intestinum_tenue', text: 'Im Dünndarm werden fast alle Nährstoffe ins Blut aufgenommen.' },
      { structureId: 'intestinum_crassum', text: 'Der Dickdarm entzieht dem Rest Wasser und dickt den Stuhl ein.' },
    ],
  },
  {
    id: 'bein',
    title: 'Hüfte und Bein',
    summary: 'Vom Becken über den Oberschenkel bis zur Wade.',
    steps: [
      { structureId: 'pelvis', text: 'Das Becken verbindet die Wirbelsäule mit den Beinen und trägt das Gewicht des Oberkörpers.' },
      { structureId: 'femur', text: 'Der Oberschenkelknochen ist der längste und stärkste Knochen des Körpers.' },
      { structureId: 'quadriceps', text: 'Der vierköpfige Schenkelstrecker an der Vorderseite streckt das Knie.' },
      { structureId: 'hamstrings', text: 'Die hinteren Oberschenkelmuskeln beugen das Knie und strecken die Hüfte.' },
      { structureId: 'patella', text: 'Die Kniescheibe liegt in der Sehne des Schenkelstreckers und verbessert dessen Hebelwirkung.' },
      { structureId: 'tibia', text: 'Das Schienbein ist der tragende Knochen des Unterschenkels.' },
      { structureId: 'fibula', text: 'Das Wadenbein liegt seitlich daneben und dient vor allem Muskeln als Ansatz.' },
      { structureId: 'gastrocnemius', text: 'Der Zwillingswadenmuskel hebt über die Achillessehne die Ferse und beugt das Knie.' },
    ],
  },
  {
    id: 'nervensystem',
    title: 'Gehirn und Rückenmark',
    summary: 'Die Teile des zentralen Nervensystems von oben nach unten.',
    steps: [
      { structureId: 'cerebrum', text: 'Das Großhirn ist der größte Teil des Gehirns und steuert Denken, Bewegung und bewusste Wahrnehmung.' },
      { structureId: 'cerebellum', text: 'Das Kleinhirn liegt unter dem Großhirn und koordiniert Bewegungsabläufe und das Gleichgewicht.' },
      { structureId: 'truncus_encephali', text: 'Der Hirnstamm verbindet Gehirn und Rückenmark und steuert lebenswichtige Funktionen wie Atmung und Kreislauf.' },
      { structureId: 'medulla_spinalis', text: 'Das Rückenmark verläuft im Wirbelkanal und leitet Signale zwischen Gehirn und Körper.' },
      { structureId: 'columna', text: 'Die Wirbelsäule umschließt das Rückenmark und schützt es.' },
    ],
  },
  {
    id: 'becken_harn',
    title: 'Becken und Harnwege',
    summary: 'Nieren, Blase und die Gefäße und Muskeln des Beckens.',
    steps: [
      { structureId: 'ren', text: 'Die Nieren filtern das Blut und bilden den Urin; sie liegen beidseits der Wirbelsäule hinter dem Bauchfell.' },
      { structureId: 'vesica_urinaria', text: 'Die Harnblase speichert den Urin, bis er über die Harnröhre ausgeschieden wird.' },
      { structureId: 'pelvis', text: 'Das Becken umgibt Harnblase und weitere Beckenorgane und trägt die Last des Oberkörpers.' },
      { structureId: 'beckenboden', text: 'Der Beckenboden schließt das Becken nach unten ab und stützt die Beckenorgane.' },
      { structureId: 'arteriae_iliacae', text: 'Die Beckenarterien gehen aus der Aorta hervor und versorgen Becken und Beine.' },
      { structureId: 'venae_iliacae', text: 'Die Beckenvenen sammeln das Blut aus Becken und Beinen und münden in die untere Hohlvene.' },
    ],
  },
  {
    id: 'hand_fuss',
    title: 'Hand und Fuß',
    summary: 'Knochen, Muskeln und Bänder an den Enden der Gliedmaßen.',
    steps: [
      { structureId: 'carpi_manus', text: 'Die Handwurzelknochen bilden die Basis der Hand und gliedern sich in zwei Reihen.' },
      { structureId: 'metacarpi', text: 'Die Mittelhandknochen verbinden Handwurzel und Finger.' },
      { structureId: 'phalanges_manus', text: 'Die Fingerglieder bilden die Finger; der Daumen hat zwei, die übrigen Finger haben drei.' },
      { structureId: 'retinaculum_flexorum', text: 'Das Retinaculum flexorum spannt sich über die Handwurzel und hält die Beugesehnen in Position.' },
      { structureId: 'musculi_manus', text: 'Die kurzen Handmuskeln ermöglichen feine Bewegungen von Daumen und Fingern.' },
      { structureId: 'tarsi', text: 'Die Fußwurzelknochen tragen das Körpergewicht; der größte ist das Fersenbein.' },
      { structureId: 'metatarsi', text: 'Die Mittelfußknochen verbinden Fußwurzel und Zehen und bilden das Fußgewölbe mit.' },
      { structureId: 'phalanges_pedis', text: 'Die Zehenglieder bilden die Zehen, die beim Abrollen des Fußes mithelfen.' },
      { structureId: 'ligamentum_plantare_longum', text: 'Das lange Fußsohlenband stabilisiert das Längsgewölbe des Fußes.' },
      { structureId: 'musculi_pedis', text: 'Die kurzen Fußmuskeln halten das Fußgewölbe und unterstützen das Abrollen.' },
    ],
  },
  {
    id: 'kopf_hals',
    title: 'Kopf und Hals',
    summary: 'Schädel, Halsgefäße, Halsmuskeln und Luftröhre.',
    steps: [
      { structureId: 'cranium', text: 'Der Schädel schützt das Gehirn und bildet das knöcherne Gerüst des Gesichts.' },
      { structureId: 'arteria_carotis_communis', text: 'Die gemeinsame Halsschlagader versorgt Kopf und Hals mit Blut; ihr Puls ist seitlich am Hals tastbar.' },
      { structureId: 'venae_colli', text: 'Die Halsvenen führen das Blut aus Kopf und Hals zurück zum Herzen.' },
      { structureId: 'sternocleidomastoideus', text: 'Der Kopfwender zieht vom Brustbein und Schlüsselbein zum Schädel und dreht und neigt den Kopf.' },
      { structureId: 'scaleni', text: 'Die Treppenmuskeln ziehen von der Halswirbelsäule zu den oberen Rippen und neigen den Hals; sie helfen auch beim Einatmen.' },
      { structureId: 'musculi_infrahyoidei', text: 'Die Zungenbeinmuskeln unterhalb des Zungenbeins ziehen es beim Schlucken und Sprechen nach unten.' },
      { structureId: 'trachea', text: 'Die Luftröhre verläuft vorn am Hals und führt die Atemluft in den Brustkorb.' },
    ],
  },
]

export function getPath(id: string): LearningPath | undefined {
  return learningPaths.find((p) => p.id === id)
}

/** Alle Strukturen eines Pfads (in Reihenfolge, ohne Duplikate) für die 3D-Szene. */
export function getPathStructures(path: LearningPath): AnatomyStructure[] {
  const seen = new Set<string>()
  const result: AnatomyStructure[] = []
  for (const step of path.steps) {
    const s = getStructure(step.structureId)
    if (s && !seen.has(s.id)) {
      seen.add(s.id)
      result.push(s)
    }
  }
  return result
}
