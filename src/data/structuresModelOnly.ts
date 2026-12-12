import type { AnatomyStructure } from '../types/anatomy'

/**
 * Strukturen, die nur im BodyParts3D-Modell existieren (kein Platzhalter-Körper).
 * Ohne GLB-Datei bleiben sie unsichtbar; Zuordnung zu FMA-Konzepten: scripts/build-bodyparts3d-glb.ts
 */
type ModelOnly = Omit<AnatomyStructure, 'placeholderMeshes'>

const entries: ModelOnly[] = [
  // ── Skelettsystem ──────────────────────────────────────────────
  {
    id: 'sternum',
    name: 'Brustbein',
    latinName: 'Sternum',
    system: 'Skelettsystem',
    description:
      'Das Brustbein ist ein flacher Knochen in der Mitte der vorderen Brustwand. Es verbindet die Rippen über Knorpel und schützt Herz und große Gefäße.',
    facts: [
      'Gliedert sich in Handgriff (Manubrium), Körper (Corpus) und Schwertfortsatz (Processus xiphoideus).',
      'Der Angulus sterni zwischen Handgriff und Körper ist ein wichtiger Tastpunkt (Höhe der 2. Rippe).',
      'Enthält rotes Knochenmark und wird deshalb für Knochenmarkpunktionen genutzt.',
    ],
    color: '#e3d6bb',
  },
  {
    id: 'costae',
    name: 'Rippen',
    latinName: 'Costae',
    system: 'Skelettsystem',
    description:
      'Die zwölf Rippenpaare bilden zusammen mit Brustbein und Brustwirbelsäule den Brustkorb. Sie schützen Herz und Lunge und sind an der Atmung beteiligt.',
    facts: [
      'Rippen 1–7 sind „echte“ Rippen und erreichen das Brustbein direkt über Knorpel.',
      'Rippen 8–10 sind „unechte“ Rippen, 11 und 12 „freie“ Rippen ohne Verbindung nach vorn.',
      'Beim Einatmen heben sich die Rippen und vergrößern den Brustraum.',
    ],
    color: '#ddd0b3',
  },
  {
    id: 'carpi_manus',
    name: 'Handwurzelknochen',
    latinName: 'Ossa carpi',
    system: 'Skelettsystem',
    description:
      'Die acht Handwurzelknochen liegen in zwei Reihen zwischen Unterarm und Mittelhand und bilden die Grundlage des Handgelenks.',
    facts: [
      'Proximale Reihe: Kahnbein, Mondbein, Dreiecksbein und Erbsenbein.',
      'Distale Reihe: großes und kleines Vieleckbein, Kopfbein und Hakenbein.',
      'Das Kahnbein (Os scaphoideum) bricht am häufigsten und heilt wegen seiner schwachen Durchblutung oft schlecht.',
    ],
    color: '#e8dcc0',
  },
  {
    id: 'metacarpi',
    name: 'Mittelhandknochen',
    latinName: 'Ossa metacarpi',
    system: 'Skelettsystem',
    description:
      'Die fünf Mittelhandknochen bilden die Handfläche und verbinden die Handwurzel mit den Fingern.',
    facts: [
      'Sie werden vom Daumen zum Kleinfinger mit I bis V nummiert.',
      'Die Köpfchen bilden die „Knöchel“ der Faust.',
      'Der erste Mittelhandknochen ist besonders beweglich und ermöglicht das Greifen des Daumens (Opposition).',
    ],
    color: '#e2d5b8',
  },
  {
    id: 'phalanges_manus',
    name: 'Fingerglieder',
    latinName: 'Phalanges manus',
    system: 'Skelettsystem',
    description:
      'Die 14 Fingerknochen jeder Hand sind die Glieder der Finger: Grund-, Mittel- und Endglied.',
    facts: [
      'Der Daumen hat nur zwei Glieder (Grund- und Endglied), die übrigen Finger drei.',
      'Die Endglieder tragen die Fingernägel.',
      'Die Fingerglieder sind über Scharniergelenke verbunden und nur beugbar bzw. streckbar.',
    ],
    color: '#ede1c6',
  },
  {
    id: 'tarsi',
    name: 'Fußwurzelknochen',
    latinName: 'Ossa tarsi',
    system: 'Skelettsystem',
    description:
      'Die sieben Fußwurzelknochen bilden den hinteren Teil des Fußes und tragen mit dem Sprunggelenk das Körpergewicht.',
    facts: [
      'Sprungbein (Talus) und Fersenbein (Calcaneus) bilden die hintere Reihe.',
      'Das Fersenbein ist der größte Fußknochen; an ihm setzt die Achillessehne an.',
      'Außerdem: Kahnbein, Würfelbein und drei Keilbeine.',
    ],
    color: '#e0d3b6',
  },
  {
    id: 'metatarsi',
    name: 'Mittelfußknochen',
    latinName: 'Ossa metatarsi',
    system: 'Skelettsystem',
    description:
      'Die fünf Mittelfußknochen verbinden Fußwurzel und Zehen und bilden das Quer- und Längsgewölbe des Fußes mit.',
    facts: [
      'Sie werden von der Großzehe zur Kleinzehe mit I bis V nummiert.',
      'Der Mittelfußknochen V ist durch die Muskelzüge häufig von Abrissbrüchen betroffen.',
      'Beim Abrollen des Fußes tragen die Köpfchen das Körpergewicht.',
    ],
    color: '#d9ccae',
  },
  {
    id: 'phalanges_pedis',
    name: 'Zehenglieder',
    latinName: 'Phalanges pedis',
    system: 'Skelettsystem',
    description:
      'Die 14 Zehenknochen jedes Fußes: Die Großzehe hat zwei Glieder, die übrigen Zehen drei.',
    facts: [
      'Die Großzehe (Hallux) trägt beim Abstoßen den größten Teil der Last.',
      'Die Zehenglieder sind deutlich kürzer als die Fingerglieder.',
      'Gegenüber der Hand ist die Beweglichkeit der Zehen stark eingeschränkt.',
    ],
    color: '#e6d9bc',
  },
  {
    id: 'clavicula',
    name: 'Schlüsselbein',
    latinName: 'Clavicula',
    system: 'Skelettsystem',
    description:
      'Das Schlüsselbein ist die einzige knöcherne Verbindung zwischen Schultergürtel und Rumpf. Es hält die Schulter auf Abstand zum Brustkorb.',
    facts: [
      'Verbindet Brustbein (Sternoklavikulargelenk) und Schulterblatt (Akromioklavikulargelenk).',
      'Ist der am häufigsten gebrochene Knochen im Kindesalter.',
      'Hat eine S-förmige Krümmung.',
    ],
    color: '#e8dcc4',
  },
  {
    id: 'scapula',
    name: 'Schulterblatt',
    latinName: 'Scapula',
    system: 'Skelettsystem',
    description:
      'Das Schulterblatt ist ein flacher, dreieckiger Knochen auf der Rückseite des Brustkorbs. Es bildet mit dem Oberarmkopf das Schultergelenk.',
    facts: [
      'Trägt die Gelenkpfanne (Cavitas glenoidalis) des Schultergelenks.',
      'Die Schulterblattgräte (Spina scapulae) endet in der Schulterhöhe (Acromion).',
      'Liegt nur über Muskeln beweglich am Brustkorb – es gibt kein echtes Gelenk zum Rumpf.',
    ],
    color: '#e3d6bb',
  },
  {
    id: 'humerus',
    name: 'Oberarmknochen',
    latinName: 'Humerus',
    system: 'Skelettsystem',
    description:
      'Der Oberarmknochen ist ein Röhrenknochen zwischen Schulter und Ellenbogen. Er bildet mit dem Schulterblatt das Schultergelenk und mit Elle und Speiche das Ellenbogengelenk.',
    facts: [
      'Der Oberarmkopf (Caput humeri) sitzt in der flachen Gelenkpfanne des Schulterblatts – das erlaubt große Beweglichkeit.',
      'Am Collum chirurgicum brechen Knochen besonders häufig.',
      'Der Nervus radialis verläuft in einer Furche entlang des Schafts.',
    ],
    color: '#e8dcc4',
  },
  {
    id: 'radius',
    name: 'Speiche',
    latinName: 'Radius',
    system: 'Skelettsystem',
    description:
      'Die Speiche liegt im Unterarm auf der Daumenseite. Sie ermöglicht gemeinsam mit der Elle die Drehung des Unterarms (Pronation und Supination).',
    facts: [
      'Bei der Supination liegen Speiche und Elle parallel, bei der Pronation kreuzen sie sich.',
      'Der Speichenbruch nahe dem Handgelenk ist einer der häufigsten Knochenbrüche beim Menschen.',
      'Der Puls lässt sich an der Arteria radialis über der Speiche tasten.',
    ],
    color: '#e3d6bb',
  },
  {
    id: 'ulna',
    name: 'Elle',
    latinName: 'Ulna',
    system: 'Skelettsystem',
    description:
      'Die Elle liegt im Unterarm auf der Kleinfingerseite. Mit ihrem Ellenhaken (Olecranon) bildet sie den Hauptanteil des Ellenbogengelenks.',
    facts: [
      'Das Olecranon ist die tastbare Spitze des Ellenbogens.',
      'Die Elle ist am Ellenbogen dicker, die Speiche am Handgelenk.',
      'Speiche und Elle sind durch eine Membrana interossea verbunden.',
    ],
    color: '#ddd0b3',
  },
  {
    id: 'femur',
    name: 'Oberschenkelknochen',
    latinName: 'Femur',
    system: 'Skelettsystem',
    description:
      'Der Oberschenkelknochen ist der längste und stärkste Knochen des Körpers. Er verbindet Hüft- und Kniegelenk.',
    facts: [
      'Der Schenkelhals ist eine typische Bruchstelle, vor allem im höheren Alter.',
      'Das Femur macht etwa ein Viertel der Körpergröße aus.',
      'Der Oberschenkelkopf (Caput femoris) sitzt in der Hüftpfanne (Acetabulum).',
    ],
    color: '#e8dcc4',
  },
  {
    id: 'tibia',
    name: 'Schienbein',
    latinName: 'Tibia',
    system: 'Skelettsystem',
    description:
      'Das Schienbein ist der tragende Knochen des Unterschenkels. Es nimmt das Körpergewicht vom Oberschenkel auf und leitet es zum Fuß.',
    facts: [
      'Die Vorderkante des Schienbeins liegt direkt unter der Haut und ist gut tastbar.',
      'Bildet mit dem Oberschenkelknochen das Kniegelenk und mit dem Sprungbein das obere Sprunggelenk.',
      'Der innere Knöchel (Malleolus medialis) gehört zur Tibia.',
    ],
    color: '#e3d6bb',
  },
  {
    id: 'fibula',
    name: 'Wadenbein',
    latinName: 'Fibula',
    system: 'Skelettsystem',
    description:
      'Das Wadenbein ist ein schlanker Knochen neben dem Schienbein. Es trägt kaum Gewicht, dient aber als Muskelansatz und stabilisiert das Sprunggelenk.',
    facts: [
      'Der äußere Knöchel (Malleolus lateralis) gehört zur Fibula.',
      'Gilt als Spenderknochen in der rekonstruktiven Chirurgie, da sie kaum Last trägt.',
      'Ist mit der Tibia durch eine Membrana interossea verbunden.',
    ],
    color: '#ddd0b3',
  },

  // ── Muskelsystem ───────────────────────────────────────────────
  {
    id: 'pectoralis_major',
    name: 'Großer Brustmuskel',
    latinName: 'Musculus pectoralis major',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    description:
      'Der große Brustmuskel ist ein fächerförmiger Muskel an der Vorderseite des Brustkorbs. Er führt den Arm nach vorn und innen und dreht ihn nach innen.',
    facts: [
      'Entspringt an Schlüsselbein, Brustbein und Rippenknorpeln und setzt am Oberarmknochen an.',
      'Wird vom Nervus pectoralis medialis und lateralis versorgt.',
      'Beim Klimmzug und Liegestütz arbeitet er mit.',
    ],
    color: '#b5483a',
  },
  {
    id: 'diaphragma',
    name: 'Zwerchfell',
    latinName: 'Diaphragma',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    description:
      'Das Zwerchfell ist ein kuppelförmiger Muskel zwischen Brust- und Bauchraum. Es ist der wichtigste Atemmuskel.',
    facts: [
      'Bei der Einatmung zieht es sich zusammen und flacht ab; die Lunge füllt sich.',
      'Durch das Zwerchfell ziehen Speiseröhre, Aorta und untere Hohlvene.',
      'Der Nervus phrenicus (C3–C5) steuert es – „C3, 4, 5 hält das Zwerchfell am Leben“.',
    ],
    color: '#a8553f',
  },

  // Tiefe und große Muskeln: nur im Erkunden-Modus, anfangs ausgeblendet (exploreOnly)
  {
    id: 'deltoideus',
    name: 'Deltamuskel',
    latinName: 'Musculus deltoideus',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Deltamuskel bildet die Rundung der Schulter und hebt den Arm zur Seite. Er ist dreigeteilt und kann den Arm je nach Anteil nach vorn, seitlich oder nach hinten führen.',
    facts: [
      'Pars clavicularis (Anteversion), Pars acromialis (Abduktion) und Pars spinalis (Retroversion).',
      'Entspringt an Schlüsselbein, Akromion und Schultergräte und setzt an der Tuberositas deltoidea des Oberarmknochens an.',
      'Wird vom Nervus axillaris versorgt, der bei Brüchen des Oberarmhalses gefährdet ist.',
    ],
    color: '#b84a3c',
  },
  {
    id: 'trapezius',
    name: 'Kapuzenmuskel',
    latinName: 'Musculus trapezius',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Kapuzenmuskel ist ein großer, dreieckiger Muskel vom Hinterkopf über Nacken und Schultern bis in die mittlere Brustwirbelsäule. Er bewegt und fixiert das Schulterblatt.',
    facts: [
      'Gliedert sich in einen absteigenden (hebt die Schulter), queren (zieht das Schulterblatt zur Wirbelsäule) und aufsteigenden Teil (senkt es).',
      'Wird vom Nervus accessorius (XI. Hirnnerv) versorgt.',
      'Der Name stammt von der Trapezform, die beide Muskeln zusammen auf dem Rücken bilden.',
    ],
    color: '#a8453a',
  },
  {
    id: 'biceps_brachii',
    name: 'Zweiköpfiger Oberarmmuskel',
    latinName: 'Musculus biceps brachii',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Bizeps liegt an der Vorderseite des Oberarms. Er beugt den Ellenbogen und dreht den Unterarm nach außen (Supination).',
    facts: [
      'Caput longum und Caput breve entspringen am Schulterblatt, der Ansatz liegt an der Tuberositas radii.',
      'Wird vom Nervus musculocutaneus versorgt.',
      'Der Bizepssehnenreflex prüft die Rückenmarkssegmente C5/C6.',
    ],
    color: '#c25040',
  },
  {
    id: 'triceps_brachii',
    name: 'Dreiköpfiger Oberarmmuskel',
    latinName: 'Musculus triceps brachii',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Trizeps bedeckt die Rückseite des Oberarms und ist der einzige Strecker des Ellenbogengelenks.',
    facts: [
      'Besteht aus Caput longum, laterale und mediale; nur der lange Kopf entspringt am Schulterblatt.',
      'Setzt am Olecranon der Elle an und wird vom Nervus radialis versorgt.',
      'Der Trizepssehnenreflex prüft die Segmente C7/C8.',
    ],
    color: '#b04638',
  },
  {
    id: 'brachialis',
    name: 'Oberarmmuskel',
    latinName: 'Musculus brachialis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Oberarmmuskel liegt unter dem Bizeps und beugt den Ellenbogen – unabhängig von der Stellung des Unterarms.',
    facts: [
      'Entspringt an der Vorderseite des Oberarmknochens und setzt an der Tuberositas ulnae an.',
      'Gilt als „Arbeitspferd“ der Ellenbogenbeuger.',
      'Wird überwiegend vom Nervus musculocutaneus versorgt.',
    ],
    color: '#9f4034',
  },
  {
    id: 'rhomboidei',
    name: 'Rautenmuskeln',
    latinName: 'Musculi rhomboidei',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die beiden Rautenmuskeln (major und minor) liegen unter dem Kapuzenmuskel und ziehen das Schulterblatt zur Wirbelsäule.',
    facts: [
      'Sie ziehen das Schulterblatt nach innen und oben und fixieren es am Rumpf.',
      'Versorgung durch den Nervus dorsalis scapulae.',
      'Verspannungen zwischen den Schulterblättern betreffen oft diese Muskeln.',
    ],
    color: '#a04235',
  },
  {
    id: 'serratus_anterior',
    name: 'Vorderer Sägemuskel',
    latinName: 'Musculus serratus anterior',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der vordere Sägemuskel zieht von den oberen Rippen zur Innenseite des Schulterblatts und hält es am Brustkorb.',
    facts: [
      'Seine zackigen Ursprünge an den Rippen erinnern an eine Säge.',
      'Fällt der Nervus thoracicus longus aus, steht das Schulterblatt flügelartig ab (Scapula alata).',
      'Hilft beim Anheben des Arms über die Horizontale und beim Vorstoßen („Boxermuskel“).',
    ],
    color: '#c0503f',
  },
  {
    id: 'obliquus_externus',
    name: 'Äußerer schräger Bauchmuskel',
    latinName: 'Musculus obliquus externus abdominis',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der äußere schräge Bauchmuskel ist die oberflächlichste der seitlichen Bauchmuskelschichten. Er beugt und dreht den Rumpf und bildet die Bauchpresse.',
    facts: [
      'Seine Fasern verlaufen wie die Finger in den Hosentaschen – von oben außen nach unten innen.',
      'Bildet mit seiner Sehnenplatte Teile der Rektusscheide und das Leistenband.',
      'Bei einseitiger Kontraktion dreht er den Rumpf zur Gegenseite.',
    ],
    color: '#b34c3e',
  },
  {
    id: 'rotatorenmanschette',
    name: 'Rotatorenmanschette',
    latinName: 'Musculi supraspinatus, infraspinatus, teres minor und subscapularis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die Rotatorenmanschette besteht aus vier Muskeln, die den Oberarmkopf in der flachen Schultergelenkpfanne zentrieren und den Arm drehen.',
    facts: [
      'Merkwort „SITS“: Supraspinatus, Infraspinatus, Teres minor, Subscapularis.',
      'Die Sehne des Supraspinatus reißt am häufigsten, oft bei Überkopfarbeit.',
      'Der Subscapularis dreht nach innen, die anderen drei drehen nach außen bzw. spreizen den Arm.',
    ],
    color: '#a63f33',
  },
  {
    id: 'erector_spinae',
    name: 'Rückenstrecker',
    latinName: 'Musculus erector spinae',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Rückenstrecker ist ein kräftiger Muskelstrang beiderseits der Wirbelsäule. Er richtet den Rumpf auf und hält ihn aufrecht.',
    facts: [
      'Besteht aus mehreren Zügen: Iliocostalis, Longissimus und Spinalis.',
      'Streckt die Wirbelsäule und neigt sie bei einseitiger Aktion zur Seite.',
      'Verspannungen und Schmerzen im unteren Rücken betreffen häufig diese Muskulatur.',
    ],
    color: '#9c3f34',
  },
  {
    id: 'sternocleidomastoideus',
    name: 'Kopfwender',
    latinName: 'Musculus sternocleidomastoideus',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Kopfwender zieht schräg vom Brustbein und Schlüsselbein zum Warzenfortsatz hinter dem Ohr und dreht und neigt den Kopf.',
    facts: [
      'Einseitig: Kopf zur gleichen Seite neigen und zur Gegenseite drehen; beidseitig: Kopf vorstrecken bzw. bei fixiertem Kopf Atemhilfsmuskel.',
      'Wird vom Nervus accessorius versorgt.',
      'Ist er verkürzt, entsteht ein Schiefhals (Torticollis).',
    ],
    color: '#b94f41',
  },
  {
    id: 'iliopsoas',
    name: 'Lenden-Darmbein-Muskel',
    latinName: 'Musculus iliopsoas',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Lenden-Darmbein-Muskel besteht aus Psoas major und Iliacus. Er ist der stärkste Hüftbeuger und liegt tief in Bauch und Becken.',
    facts: [
      'Beide Anteile setzen gemeinsam am Trochanter minor des Oberschenkelknochens an.',
      'Beugt die Hüfte und ist beim Gehen, Treppensteigen und Aufrichten aus der Rückenlage wichtig.',
      'Versorgung durch den Plexus lumbalis und den Nervus femoralis.',
    ],
    color: '#a2403a',
  },
  {
    id: 'gluteus_maximus',
    name: 'Großer Gesäßmuskel',
    latinName: 'Musculus gluteus maximus',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der große Gesäßmuskel ist der massigste Muskel des Körpers. Er streckt die Hüfte und dreht das Bein nach außen.',
    facts: [
      'Wichtig beim Aufstehen aus der Hocke, Treppensteigen und Bergaufgehen.',
      'Setzt am Tractus iliotibialis und an der Tuberositas glutea an.',
      'Wird vom Nervus gluteus inferior versorgt.',
    ],
    color: '#b64a3d',
  },
  {
    id: 'gluteus_medius',
    name: 'Mittlerer Gesäßmuskel',
    latinName: 'Musculus gluteus medius',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der mittlere Gesäßmuskel spreizt das Bein zur Seite und stabilisiert beim Gehen das Becken.',
    facts: [
      'Hält im Einbeinstand das Becken waagerecht.',
      'Fällt er aus, sinkt das Becken zur Spielbeinseite (Trendelenburg-Zeichen).',
      'Wird vom Nervus gluteus superior versorgt.',
    ],
    color: '#a9453a',
  },
  {
    id: 'quadriceps',
    name: 'Vierköpfiger Oberschenkelstrecker',
    latinName: 'Musculus quadriceps femoris',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Quadrizeps bedeckt die Vorderseite des Oberschenkels und ist der kräftigste Kniestrecker.',
    facts: [
      'Vier Köpfe: Rectus femoris, Vastus lateralis, Vastus medialis und Vastus intermedius.',
      'Nur der Rectus femoris zieht auch über das Hüftgelenk und beugt dieses.',
      'Die Sehne umschließt die Kniescheibe; der Patellarsehnenreflex prüft die Segmente L3/L4.',
    ],
    color: '#c1523f',
  },
  {
    id: 'sartorius',
    name: 'Schneidermuskel',
    latinName: 'Musculus sartorius',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Schneidermuskel ist der längste Muskel des Körpers. Er verläuft schräg über die Vorderseite des Oberschenkels.',
    facts: [
      'Beugt Hüfte und Knie und dreht das Bein nach außen – die Haltung des Schneidersitzes.',
      'Zieht von der Spina iliaca anterior superior zum Pes anserinus an der Innenseite des Schienbeins.',
      'Wird vom Nervus femoralis versorgt.',
    ],
    color: '#b04a3c',
  },
  {
    id: 'hamstrings',
    name: 'Ischiokrurale Muskeln',
    latinName: 'Musculi ischiocrurales',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die hintere Oberschenkelmuskulatur beugt das Knie und streckt die Hüfte.',
    facts: [
      'Besteht aus Biceps femoris, Semitendinosus und Semimembranosus.',
      'Entspringt am Sitzbeinhöcker (Tuber ischiadicum) und setzt am Unterschenkel an.',
      'Zerrungen entstehen häufig bei Sprints; sie werden vom Nervus ischiadicus versorgt.',
    ],
    color: '#a8443a',
  },
  {
    id: 'adduktoren',
    name: 'Adduktoren',
    latinName: 'Musculi adductores',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die Adduktoren an der Innenseite des Oberschenkels ziehen das Bein zur Körpermitte.',
    facts: [
      'Zur Gruppe zählen Adductor longus, brevis und magnus sowie Gracilis und Pectineus.',
      'Werden vom Nervus obturatorius versorgt.',
      'Die „Leistenzerrung“ von Fußballern betrifft meist ihre Ansatzsehnen am Schambein.',
    ],
    color: '#b2493d',
  },
  {
    id: 'gastrocnemius',
    name: 'Zwillingswadenmuskel',
    latinName: 'Musculus gastrocnemius',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Zwillingswadenmuskel formt die Wade. Seine zwei Köpfe entspringen oberhalb des Kniegelenks am Oberschenkelknochen.',
    facts: [
      'Bildet mit dem Schollenmuskel den Musculus triceps surae; beide enden in der Achillessehne am Fersenbein.',
      'Streckt den Fuß nach unten (Plantarflexion) und beugt das Knie.',
      'Der Achillessehnenreflex prüft das Segment S1; Versorgung durch den Nervus tibialis.',
    ],
    color: '#be4f3f',
  },
  {
    id: 'soleus',
    name: 'Schollenmuskel',
    latinName: 'Musculus soleus',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Schollenmuskel liegt unter dem Zwillingswadenmuskel und ist ein wichtiger Fußsenker.',
    facts: [
      'Entspringt an Schienbein und Wadenbein und überspringt das Kniegelenk nicht.',
      'Wirkt als „Muskelpumpe“ und fördert den Rückstrom des venösen Blutes zum Herzen.',
      'Die tiefen Beinvenen darunter sind häufiger Sitz von Thrombosen.',
    ],
    color: '#a3403a',
  },
  {
    id: 'tibialis_anterior',
    name: 'Vorderer Schienbeinmuskel',
    latinName: 'Musculus tibialis anterior',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der vordere Schienbeinmuskel liegt an der Vorderseite des Unterschenkels und hebt den Fuß.',
    facts: [
      'Dorsalextension (Fußheben) und Supination des Fußes.',
      'Wird vom Nervus fibularis profundus versorgt.',
      'Bei Lähmung hängt der Fuß herab: Fallfuß mit Steppergang.',
    ],
    color: '#b44b3d',
  },

  {
    id: 'flexores_antebrachii',
    name: 'Oberflächliche Unterarmbeuger',
    latinName: 'Musculi flexores antebrachii superficiales',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die Unterarmbeuger liegen an der Beugeseite (Handflächenseite) des Unterarms. Sie beugen Handgelenk und Finger und drehen den Unterarm nach innen (Pronation).',
    facts: [
      'Oberflächliche und mittlere Schicht: Musculus pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris und flexor digitorum superficialis. Die tiefe Schicht steht unter „Tiefe Unterarmbeuger“.',
      'Die meisten entspringen am medialen Epicondylus des Oberarmknochens („Beugerursprung“) – dort sitzt beim „Golferellenbogen“ der Schmerz.',
      'Der Nervus medianus und der Nervus ulnaris versorgen die Gruppe; der Medianus verläuft im Karpaltunnel zur Hand.',
    ],
    color: '#b34c3e',
  },
  {
    id: 'extensores_antebrachii',
    name: 'Oberflächliche Unterarmstrecker',
    latinName: 'Musculi extensores antebrachii superficiales',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die Unterarmstrecker liegen an der Streckseite (Handrückenseite) des Unterarms. Sie strecken Handgelenk und Finger und drehen den Unterarm nach außen (Supination).',
    facts: [
      'Oberflächliche Schicht: Musculus brachioradialis, extensor carpi radialis longus und brevis, extensor digitorum, extensor digiti minimi, extensor carpi ulnaris sowie Musculus anconeus. Die tiefe Schicht steht unter „Tiefe Unterarmstrecker“.',
      'Die meisten entspringen am lateralen Epicondylus des Oberarmknochens – beim „Tennisellenbogen“ ist dieser Ursprung gereizt.',
      'Der Nervus radialis versorgt die Gruppe; bei Ausfall hängt die Hand herab (Fallhand).',
    ],
    color: '#a94538',
  },
  {
    id: 'musculi_manus',
    name: 'Handmuskeln',
    latinName: 'Musculi manus',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die kurzen Handmuskeln liegen in der Hohlhand und ermöglichen feine Bewegungen von Daumen und Fingern.',
    facts: [
      'Daumenballen (Thenar): Abductor pollicis brevis, flexor pollicis brevis, opponens pollicis und adductor pollicis.',
      'Kleinfingerballen (Hypothenar): Abductor, flexor brevis und opponens digiti minimi.',
      'Dazu kommen die Mm. lumbricales und die Mm. interossei, die die Fingergrundgelenke beugen und die Finger spreizen bzw. schließen.',
    ],
    color: '#bb5243',
  },
  {
    id: 'musculi_pedis',
    name: 'Fußmuskeln',
    latinName: 'Musculi pedis',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die kurzen Fußmuskeln liegen vor allem an der Fußsohle. Sie spannen das Fußgewölbe und bewegen die Zehen.',
    facts: [
      'Großzehenballen: Abductor hallucis, flexor hallucis brevis und adductor hallucis.',
      'Dazu Musculus flexor digitorum brevis, flexor accessorius (quadratus plantae), abductor digiti minimi, die Mm. lumbricales und interossei sowie auf dem Fußrücken Musculus extensor hallucis brevis.',
      'Gemeinsam mit der Plantaraponeurose halten sie das Längs- und Quergewölbe; bei Schwäche droht ein Senk- oder Plattfuß.',
    ],
    color: '#b04a3c',
  },

  // ── Herz-Kreislauf-System ──────────────────────────────────────
  {
    id: 'aorta',
    name: 'Aorta',
    latinName: 'Aorta',
    system: 'Herz-Kreislauf-System',
    description:
      'Die Aorta ist die Hauptschlagader des Körpers. Sie entspringt der linken Herzkammer und versorgt über ihre Äste alle Organe mit sauerstoffreichem Blut.',
    facts: [
      'Gliedert sich in Aorta ascendens, Aortenbogen (Arcus aortae) und Aorta descendens.',
      'Am Aortenbogen entspringen Truncus brachiocephalicus, linke A. carotis communis und linke A. subclavia.',
      'Ihr Durchmesser beträgt etwa 2–3 cm.',
    ],
    color: '#d1453b',
  },

  // ── Atmungssystem ──────────────────────────────────────────────
  {
    id: 'trachea',
    name: 'Luftröhre',
    latinName: 'Trachea',
    system: 'Atmungssystem',
    description:
      'Die Luftröhre verbindet den Kehlkopf mit den beiden Hauptbronchien. Hufeisenförmige Knorpelspangen halten sie offen.',
    facts: [
      'Ist etwa 10–12 cm lang und teilt sich in der Bifurcatio tracheae in die Hauptbronchien.',
      'Die Rückwand (Paries membranaceus) besteht aus Muskulatur und grenzt an die Speiseröhre.',
      'Das Flimmerepithel transportiert Schleim und Fremdkörper Richtung Rachen.',
    ],
    color: '#8fc4d8',
  },

  // ── Verdauungssystem ───────────────────────────────────────────
  {
    id: 'oesophagus',
    name: 'Speiseröhre',
    latinName: 'Oesophagus',
    system: 'Verdauungssystem',
    description:
      'Die Speiseröhre ist ein Muskelschlauch, der den Speisebrei vom Rachen in den Magen befördert.',
    facts: [
      'Ist etwa 25 cm lang und hat drei physiologische Engen.',
      'Der Transport erfolgt durch wellenförmige Bewegungen (Peristaltik).',
      'Sie durchtritt das Zwerchfell im Hiatus oesophageus.',
    ],
    color: '#d98f7c',
  },
  {
    id: 'gaster',
    name: 'Magen',
    latinName: 'Gaster (Ventriculus)',
    system: 'Verdauungssystem',
    description:
      'Der Magen ist ein Hohlorgan im linken Oberbauch. Er speichert die Nahrung, durchmischt sie mit Magensaft und beginnt die Eiweißverdauung.',
    facts: [
      'Fasst beim Erwachsenen etwa 1,5 Liter.',
      'Belegzellen bilden Salzsäure und den Intrinsic Factor für die Vitamin‑B12‑Aufnahme.',
      'Gliedert sich in Kardia, Fundus, Corpus und Pylorus.',
    ],
    color: '#e08a75',
  },
  {
    id: 'hepar',
    name: 'Leber',
    latinName: 'Hepar',
    system: 'Verdauungssystem',
    description:
      'Die Leber ist die größte Stoffwechseldrüse des Körpers. Sie bildet Galle, baut Giftstoffe ab und speichert Nährstoffe.',
    facts: [
      'Wiegt etwa 1,5 kg und liegt im rechten Oberbauch unter dem Zwerchfell.',
      'Wird über die Pfortader (venös) und die Arteria hepatica propria (arteriell) versorgt.',
      'Kann sich nach Teilentfernung regenerieren.',
    ],
    color: '#8c3b2a',
  },
  {
    id: 'pancreas',
    name: 'Bauchspeicheldrüse',
    latinName: 'Pancreas',
    system: 'Verdauungssystem',
    description:
      'Die Bauchspeicheldrüse bildet Verdauungsenzyme (exokriner Anteil) und Hormone wie Insulin und Glukagon (endokriner Anteil).',
    facts: [
      'Liegt retroperitoneal hinter dem Magen und gliedert sich in Kopf, Körper und Schwanz.',
      'Die Langerhans-Inseln machen nur etwa 1–2 % des Gewebes aus.',
      'Der Pankreasgang mündet gemeinsam mit dem Gallengang in das Duodenum.',
    ],
    color: '#e3b86e',
  },
  {
    id: 'intestinum_tenue',
    name: 'Dünndarm',
    latinName: 'Intestinum tenue',
    system: 'Verdauungssystem',
    description:
      'Im Dünndarm findet der Großteil der Verdauung und der Nährstoffaufnahme statt. Er besteht aus Zwölffingerdarm, Leerdarm und Krummdarm.',
    facts: [
      'Ist etwa 3–5 m lang.',
      'Zotten und Mikrovilli vergrößern die Oberfläche auf mehrere Hundert Quadratmeter.',
      'Gliederung: Duodenum, Jejunum, Ileum.',
    ],
    color: '#e8a7a0',
  },
  {
    id: 'intestinum_crassum',
    name: 'Dickdarm',
    latinName: 'Intestinum crassum',
    system: 'Verdauungssystem',
    description:
      'Der Dickdarm entzieht dem Darminhalt Wasser und Elektrolyte und dickt ihn zum Stuhl ein.',
    facts: [
      'Ist etwa 1,5 m lang und umrahmt den Dünndarm.',
      'Gliedert sich in Blinddarm (Caecum), Colon ascendens, transversum, descendens, sigmoideum und Rektum.',
      'Typisch sind Taenien, Haustren und Appendices epiploicae.',
    ],
    color: '#c9786b',
  },

  // ── Harnsystem ─────────────────────────────────────────────────
  {
    id: 'ren',
    name: 'Nieren',
    latinName: 'Ren',
    system: 'Harnsystem',
    description:
      'Die Nieren filtern das Blut, scheiden Stoffwechselendprodukte als Urin aus und regulieren Wasser-, Salz- und Säure-Basen-Haushalt.',
    facts: [
      'Liegen retroperitoneal beidseits der Wirbelsäule; die rechte Niere sitzt meist etwas tiefer.',
      'Täglich werden rund 180 Liter Primärharn gebildet, daraus entstehen etwa 1,5 Liter Urin.',
      'Die funktionelle Einheit ist das Nephron.',
    ],
    color: '#a64b4b',
  },
  {
    id: 'vesica_urinaria',
    name: 'Harnblase',
    latinName: 'Vesica urinaria',
    system: 'Harnsystem',
    description:
      'Die Harnblase ist ein dehnbares Hohlorgan im kleinen Becken, das den Urin sammelt, bis er über die Harnröhre entleert wird.',
    facts: [
      'Fasst etwa 500 ml; Harndrang entsteht ab etwa 200–300 ml.',
      'Die Blasenwand besteht aus Urothel und dem Detrusormuskel.',
      'Die Harnleiter münden schräg in die Blasenwand – das verhindert den Rückfluss.',
    ],
    color: '#d9c06b',
  },

  // ── Nervensystem ───────────────────────────────────────────────
  {
    id: 'cerebrum',
    name: 'Großhirn',
    latinName: 'Cerebrum',
    system: 'Nervensystem',
    description:
      'Das Großhirn ist der größte Teil des Gehirns und die Steuerzentrale des Körpers. Es verarbeitet Sinneseindrücke, steuert Bewegungen und ist Sitz von Denken, Gedächtnis und Emotionen.',
    facts: [
      'Das gesamte Gehirn wiegt beim Erwachsenen etwa 1,3–1,5 kg und besteht aus Großhirn, Zwischenhirn, Hirnstamm und Kleinhirn.',
      'Zwei Hemisphären, getrennt durch die Längsspalte, sind über den Balken (Corpus callosum) verbunden.',
      'Verbraucht rund 20 % des Sauerstoffs des Körpers, obwohl es nur etwa 2 % der Körpermasse ausmacht.',
    ],
    color: '#d8a5b3',
  },
  // ── Gefäße ─────────────────────────────────────────────────────
  {
    id: 'vena_cava_superior',
    name: 'Obere Hohlvene',
    latinName: 'Vena cava superior',
    system: 'Herz-Kreislauf-System',
    description:
      'Die obere Hohlvene sammelt das sauerstoffarme Blut aus Kopf, Hals, Armen und oberem Brustkorb und führt es in den rechten Vorhof des Herzens.',
    facts: [
      'Entsteht hinter der ersten Rippe aus dem Zusammenfluss der beiden Vv. brachiocephalicae.',
      'Ist nur etwa 7 cm lang und besitzt keine Venenklappen.',
      'Die V. azygos mündet kurz vor dem Herzen von hinten in sie ein.',
    ],
    color: '#3b6ea8',
  },
  {
    id: 'vena_cava_inferior',
    name: 'Untere Hohlvene',
    latinName: 'Vena cava inferior',
    system: 'Herz-Kreislauf-System',
    description:
      'Die untere Hohlvene ist die größte Vene des Körpers. Sie führt das Blut aus Beinen, Becken und Bauchorganen zum rechten Vorhof.',
    facts: [
      'Entsteht auf Höhe des 5. Lendenwirbels aus den beiden Vv. iliacae communes.',
      'Zieht rechts der Wirbelsäule nach oben, durch eine Furche der Leber und das Zwerchfell.',
      'Das Blut aus dem Magen-Darm-Trakt erreicht sie erst nach der Leberpassage über die Lebervenen.',
    ],
    color: '#2f5f99',
  },
  {
    id: 'truncus_pulmonalis',
    name: 'Lungenschlagader-Stamm',
    latinName: 'Truncus pulmonalis',
    system: 'Herz-Kreislauf-System',
    description:
      'Der Truncus pulmonalis entspringt der rechten Herzkammer und teilt sich in die rechte und linke Lungenarterie. Er bringt sauerstoffarmes Blut zur Lunge.',
    facts: [
      'Die Pulmonalarterien sind die einzigen Arterien, die sauerstoffarmes Blut führen.',
      'Am Abgang aus der Kammer sitzt die Pulmonalklappe.',
      'Beim Ungeborenen verbindet der Ductus arteriosus Botalli ihn mit der Aorta und umgeht die Lunge.',
    ],
    color: '#5a7fb5',
  },
  {
    id: 'arteriae_coronariae',
    name: 'Herzkranzarterien',
    latinName: 'Arteriae coronariae',
    system: 'Herz-Kreislauf-System',
    description:
      'Die rechte und linke Herzkranzarterie entspringen direkt oberhalb der Aortenklappe und versorgen den Herzmuskel selbst mit Blut.',
    facts: [
      'Die linke Koronararterie teilt sich in den R. interventricularis anterior (RIVA) und den R. circumflexus.',
      'Die rechte Koronararterie versorgt vor allem die rechte Kammer und die Hinterwand.',
      'Ein Verschluss führt zum Herzinfarkt; Verengungen nennt man koronare Herzkrankheit (KHK).',
    ],
    color: '#d1495b',
  },
  {
    id: 'arteria_carotis_communis',
    name: 'Halsschlagader',
    latinName: 'Arteria carotis communis',
    system: 'Herz-Kreislauf-System',
    description:
      'Die gemeinsame Halsschlagader versorgt Kopf und Hals. Sie teilt sich in die innere Halsschlagader (Gehirn, Auge) und die äußere Halsschlagader (Gesicht, Hals).',
    facts: [
      'Rechts entspringt sie dem Truncus brachiocephalicus, links direkt dem Aortenbogen.',
      'Am Hals ist ihr Puls seitlich des Kehlkopfs tastbar.',
      'An der Teilungsstelle liegt der Karotissinus, ein Druckfühler für die Blutdruckregulation.',
    ],
    color: '#c0392b',
  },
  {
    id: 'arteria_subclavia',
    name: 'Schlüsselbeinarterie',
    latinName: 'Arteria subclavia',
    system: 'Herz-Kreislauf-System',
    description:
      'Die Schlüsselbeinarterie zieht unter dem Schlüsselbein zum Arm. Von ihr gehen auch Äste zu Gehirn, Hals und Brustwand ab.',
    facts: [
      'Aus ihr entspringt die A. vertebralis, die zusammen mit der A. carotis interna das Gehirn versorgt.',
      'Setzt sich in der Achselhöhle als A. axillaris und am Oberarm als A. brachialis fort.',
      'Ihr Ast A. thoracica interna dient bei Bypass-Operationen als Gefäßersatz.',
    ],
    color: '#b83a2e',
  },
  {
    id: 'arteriae_brachii',
    name: 'Armarterien',
    latinName: 'Arteria brachialis, radialis et ulnaris',
    system: 'Herz-Kreislauf-System',
    description:
      'Die A. brachialis versorgt den Oberarm und teilt sich in der Ellenbeuge in die A. radialis (Speichenseite) und die A. ulnaris (Ellenseite) für Unterarm und Hand.',
    facts: [
      'Der Puls der A. radialis wird am Handgelenk auf der Daumenseite getastet.',
      'Der Blutdruck wird meist über der A. brachialis in der Ellenbeuge gemessen.',
      'Beide Unterarmarterien verbinden sich in der Hand zu den arteriellen Handbögen.',
    ],
    color: '#cf4b3d',
  },
  {
    id: 'arteriae_iliacae',
    name: 'Beckenarterien',
    latinName: 'Arteriae iliacae',
    system: 'Herz-Kreislauf-System',
    description:
      'Die Aorta teilt sich in die beiden Aa. iliacae communes. Jede gabelt sich in die A. iliaca interna (Beckenorgane) und die A. iliaca externa (Bein).',
    facts: [
      'Die Aortengabel (Bifurcatio aortae) liegt auf Höhe des 4. Lendenwirbels.',
      'Die A. iliaca externa wird unter dem Leistenband zur A. femoralis.',
      'Die A. iliaca interna versorgt Beckenorgane, Gesäß- und Beckenwandmuskulatur.',
    ],
    color: '#a93226',
  },
  {
    id: 'arteriae_membri_inferioris',
    name: 'Beinarterien',
    latinName: 'Arteria femoralis, poplitea et tibiales',
    system: 'Herz-Kreislauf-System',
    description:
      'Die A. femoralis versorgt den Oberschenkel, wird in der Kniekehle zur A. poplitea und teilt sich dann in die vordere und hintere Schienbeinarterie für Unterschenkel und Fuß.',
    facts: [
      'Der Puls der A. femoralis ist in der Leiste tastbar.',
      'Die A. tibialis posterior ist hinter dem Innenknöchel, die A. dorsalis pedis auf dem Fußrücken tastbar.',
      'Verengungen der Beinarterien verursachen die „Schaufensterkrankheit“ (pAVK).',
    ],
    color: '#d35447',
  },
  {
    id: 'venae_iliacae',
    name: 'Beckenvenen',
    latinName: 'Venae iliacae',
    system: 'Herz-Kreislauf-System',
    description:
      'Die Beckenvenen sammeln das Blut aus Bein und Becken. Die V. iliaca externa und interna vereinigen sich zur V. iliaca communis; beide Seiten bilden die untere Hohlvene.',
    facts: [
      'Die linke V. iliaca communis wird von der rechten A. iliaca communis überkreuzt – dort entstehen häufiger Beinvenenthrombosen.',
      'Die V. iliaca externa setzt sich im Bein als V. femoralis fort.',
      'Die Venen laufen jeweils parallel zu den gleichnamigen Arterien.',
    ],
    color: '#3f79b8',
  },
  {
    id: 'venae_colli',
    name: 'Halsvenen',
    latinName: 'Venae jugulares et brachiocephalicae',
    system: 'Herz-Kreislauf-System',
    description:
      'Die V. jugularis interna führt das Blut aus Gehirn und Hals ab. Zusammen mit der V. subclavia bildet sie jeweils die V. brachiocephalica; beide vereinen sich zur oberen Hohlvene.',
    facts: [
      'Der Zusammenfluss von V. jugularis interna und V. subclavia heißt Venenwinkel.',
      'Hier mündet auch der Ductus thoracicus als Hauptlymphgang ein.',
      'Die V. jugularis interna wird oft für zentrale Venenkatheter punktiert.',
    ],
    color: '#4a86c5',
  },
  {
    id: 'vena_portae',
    name: 'Pfortader',
    latinName: 'Vena portae hepatis',
    system: 'Herz-Kreislauf-System',
    description:
      'Die Pfortader führt nährstoffreiches Blut aus Magen, Darm, Milz und Bauchspeicheldrüse zur Leber, wo es verstoffwechselt und entgiftet wird.',
    facts: [
      'Entsteht hinter dem Pankreaskopf aus V. mesenterica superior und V. splenica.',
      'Liefert etwa 75 % des Blutzuflusses der Leber.',
      'Bei Leberzirrhose staut sich das Blut zurück (portale Hypertonie), es entstehen z. B. Ösophagusvarizen.',
    ],
    color: '#6b5fa5',
  },
  {
    id: 'vena_azygos',
    name: 'Azygosvene',
    latinName: 'Vena azygos et hemiazygos',
    system: 'Herz-Kreislauf-System',
    description:
      'Die V. azygos (rechts) und die V. hemiazygos (links) verlaufen neben der Brustwirbelsäule. Sie sammeln das Blut der Brustwand und münden in die obere Hohlvene.',
    facts: [
      'Azygos bedeutet „unpaarig“ – die V. azygos hat auf der rechten Seite keine Entsprechung.',
      'Sie verbindet obere und untere Hohlvene und dient als Umgehungskreislauf (kavokavale Anastomose).',
      'Die Venen der Brustwand nehmen die Interkostalvenen auf.',
    ],
    color: '#34699f',
  },
  // ── Nervensystem ───────────────────────────────────────────────
  {
    id: 'medulla_spinalis',
    name: 'Rückenmark',
    latinName: 'Medulla spinalis',
    system: 'Nervensystem',
    description:
      'Das Rückenmark verläuft geschützt im Wirbelkanal. Es leitet Signale zwischen Gehirn und Körper und steuert einfache Reflexe selbstständig.',
    facts: [
      'Ist beim Erwachsenen etwa 40–45 cm lang und endet auf Höhe des 1.–2. Lendenwirbels (Conus medullaris).',
      'Aus ihm treten 31 Spinalnervenpaare aus.',
      'Darunter liegt die Cauda equina („Pferdeschweif“), ein Bündel der Nervenwurzeln.',
    ],
    color: '#f2d15c',
  },
  {
    id: 'cerebellum',
    name: 'Kleinhirn',
    latinName: 'Cerebellum',
    system: 'Nervensystem',
    description:
      'Das Kleinhirn liegt unter dem Großhirn in der hinteren Schädelgrube. Es koordiniert Bewegungen, hält das Gleichgewicht und steuert die Körperhaltung.',
    facts: [
      'Enthält mehr als die Hälfte aller Nervenzellen des Gehirns.',
      'Schädigungen führen zu unsicherem Gang, Zittern bei Zielbewegungen und Gleichgewichtsstörungen (Ataxie).',
      'Besteht aus zwei Hemisphären und dem mittleren Wurm (Vermis).',
    ],
    color: '#c98fa0',
  },
  {
    id: 'truncus_encephali',
    name: 'Hirnstamm',
    latinName: 'Truncus encephali',
    system: 'Nervensystem',
    description:
      'Der Hirnstamm verbindet Großhirn und Rückenmark. Er besteht aus Mittelhirn, Brücke und verlängertem Mark und steuert lebenswichtige Funktionen.',
    facts: [
      'Regelt Atmung, Herz-Kreislauf-Funktion und Bewusstsein.',
      'Hier entspringen die meisten der zwölf Hirnnerven.',
      'Bei Ausfall aller Hirnstammfunktionen (Hirntod) ist ein Weiterleben ohne Maschinen nicht möglich.',
    ],
    color: '#b87d8f',
  },
  // ── Gelenke und Bänder ─────────────────────────────────────────
  {
    id: 'disci_intervertebrales',
    name: 'Bandscheiben',
    latinName: 'Disci intervertebrales',
    system: 'Gelenke und Bänder',
    description:
      'Die Bandscheiben liegen als elastische Puffer zwischen den Wirbelkörpern. Sie dämpfen Stöße und ermöglichen Beweglichkeit der Wirbelsäule.',
    facts: [
      'Aufbau: äußerer Faserring (Anulus fibrosus) und innerer Gallertkern (Nucleus pulposus).',
      'Ein Bandscheibenvorfall tritt am häufigsten im unteren Lendenbereich auf.',
      'Bandscheiben haben keine eigenen Blutgefäße und werden über Diffusion ernährt.',
    ],
    color: '#6fb1c9',
  },
  {
    id: 'cartilagines_costales',
    name: 'Rippenknorpel',
    latinName: 'Cartilagines costales',
    system: 'Gelenke und Bänder',
    description:
      'Die Rippenknorpel verlängern die Rippen nach vorn zum Brustbein. Sie machen den Brustkorb elastisch, sodass er sich beim Atmen heben und senken kann.',
    facts: [
      'Rippen 1–7 setzen mit eigenem Knorpel direkt am Brustbein an.',
      'Die Knorpel der Rippen 8–10 vereinigen sich zum Rippenbogen (Arcus costalis).',
      'Mit dem Alter verkalken sie und der Brustkorb wird starrer.',
    ],
    color: '#8fd0c4',
  },
  {
    id: 'patella',
    name: 'Kniescheibe',
    latinName: 'Patella',
    system: 'Skelettsystem',
    description:
      'Die Kniescheibe ist ein in die Quadrizepssehne eingelagerter Knochen. Sie schützt das Kniegelenk von vorn und verbessert die Hebelwirkung der Oberschenkelstreckmuskeln.',
    facts: [
      'Größtes Sesambein des Körpers.',
      'Gleitet in einer Rinne am Oberschenkelknochen (Facies patellaris).',
      'Die Sehne unterhalb der Kniescheibe heißt Lig. patellae; hier wird der Patellarsehnenreflex ausgelöst.',
    ],
    color: '#eadfca',
  },
  {
    id: 'retinaculum_flexorum',
    name: 'Retinaculum flexorum',
    latinName: 'Retinaculum musculorum flexorum',
    system: 'Gelenke und Bänder',
    description:
      'Das Retinaculum flexorum ist ein straffes Halteband an der Handgelenksbeugeseite. Es überspannt die Handwurzelknochen und bildet das Dach des Karpaltunnels.',
    facts: [
      'Durch den Karpaltunnel ziehen der N. medianus und neun Beugesehnen.',
      'Zu viel Druck im Tunnel verursacht das Karpaltunnelsyndrom (Kribbeln in Daumen, Zeige- und Mittelfinger).',
      'Bei der operativen Entlastung wird das Band durchtrennt.',
    ],
    color: '#f0d9a3',
  },
  {
    id: 'ligamentum_plantare_longum',
    name: 'Langes Sohlenband',
    latinName: 'Ligamentum plantare longum',
    system: 'Gelenke und Bänder',
    description:
      'Das lange Sohlenband zieht an der Fußsohle vom Fersenbein zu den Mittelfußknochen. Es spannt das Längsgewölbe des Fußes und stützt es.',
    facts: [
      'Ist eines der längsten Bänder des Fußes.',
      'Zusammen mit der Plantaraponeurose verhindert es das Abflachen des Fußgewölbes.',
      'Überdehnung trägt zum Knick-Senkfuß bei.',
    ],
    color: '#f2c879',
  },
  // ── Muskulatur: oberflächliche und tiefe Schicht ──
  {
    id: 'flexores_profundi_antebrachii',
    name: 'Tiefe Unterarmbeuger',
    latinName: 'Musculi flexores antebrachii profundi',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die tiefe Beugerschicht des Unterarms liegt direkt auf Elle, Speiche und Zwischenknochenmembran. Sie beugt die Endglieder der Finger und des Daumens und dreht den Unterarm nach innen.',
    facts: [
      'Dazu gehören Musculus flexor digitorum profundus, flexor pollicis longus und pronator quadratus.',
      'Der Flexor digitorum profundus ist der einzige Muskel, der die Fingerendglieder beugt.',
      'Die Sehnen laufen gemeinsam mit denen des oberflächlichen Fingerbeugers durch den Karpaltunnel.',
    ],
    color: '#8f2d2d',
  },
  {
    id: 'extensores_profundi_antebrachii',
    name: 'Tiefe Unterarmstrecker',
    latinName: 'Musculi extensores antebrachii profundi',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die tiefe Streckerschicht liegt unter den oberflächlichen Streckern auf Elle, Speiche und Zwischenknochenmembran. Sie bewegt vor allem Daumen und Zeigefinger und supiniert den Unterarm.',
    facts: [
      'Dazu gehören Musculus supinator, abductor pollicis longus, extensor pollicis brevis und longus sowie extensor indicis.',
      'Abductor pollicis longus und extensor pollicis brevis bilden die radiale Begrenzung der „Tabatière“ (Schnupftabakgrube).',
      'Alle werden vom Nervus radialis (tiefer Ast) versorgt.',
    ],
    color: '#7e2a30',
  },
  {
    id: 'pectoralis_minor',
    name: 'Kleiner Brustmuskel',
    latinName: 'Musculus pectoralis minor',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der kleine Brustmuskel liegt unter dem großen Brustmuskel und zieht vom Rabenschnabelfortsatz des Schulterblatts zu den Rippen 3–5.',
    facts: [
      'Senkt das Schulterblatt und zieht es nach vorn; hebt bei fixiertem Schulterblatt die Rippen (Hilfsatemmuskel).',
      'Die Gefäß-Nerven-Straße der Achselhöhle zieht unter seiner Sehne zum Arm (Pectoralis-minor-Syndrom).',
      'Dient als Leitstruktur zur Einteilung der Achsellymphknoten in Level I–III.',
    ],
    color: '#8a2b36',
  },
  {
    id: 'subclavius',
    name: 'Unterschlüsselbeinmuskel',
    latinName: 'Musculus subclavius',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der kleine Unterschlüsselbeinmuskel liegt zwischen Schlüsselbein und 1. Rippe und stabilisiert das Schlüsselbein im Brustbein-Schlüsselbein-Gelenk.',
    facts: [
      'Zieht das Schlüsselbein nach unten und zum Brustbein.',
      'Schützt Plexus brachialis und Vena subclavia vor Druck bei Schlüsselbeinbrüchen.',
      'Wird vom Nervus subclavius (C5–C6) versorgt.',
    ],
    color: '#962f3a',
  },
  {
    id: 'levator_scapulae',
    name: 'Schulterblattheber',
    latinName: 'Musculus levator scapulae',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Schulterblattheber zieht von den Querfortsätzen der oberen Halswirbel zum oberen Schulterblattwinkel. Er liegt unter dem Kapuzenmuskel.',
    facts: [
      'Hebt das Schulterblatt und neigt es nach unten innen; bei fixiertem Schulterblatt neigt er die Halswirbelsäule zur Seite.',
      'Häufige Quelle von Nackenverspannungen („Schulter-Nacken-Schmerz“).',
      'Wird vom Nervus dorsalis scapulae und Ästen des Plexus cervicalis versorgt.',
    ],
    color: '#8c3030',
  },
  {
    id: 'teres_major',
    name: 'Großer Rundmuskel',
    latinName: 'Musculus teres major',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der große Rundmuskel verläuft vom unteren Schulterblattwinkel zur Oberarmvorderseite. Er bildet zusammen mit dem breiten Rückenmuskel die hintere Achselfalte.',
    facts: [
      'Innenrotation, Adduktion und Retroversion des Arms („Sekretärsmuskel“).',
      'Bildet mit Teres minor, Trizepslangkopf und Humerus die mediale und laterale Achsellücke.',
      'Gehört nicht zur Rotatorenmanschette.',
    ],
    color: '#b04a3c',
  },
  {
    id: 'coracobrachialis',
    name: 'Hakenarmmuskel',
    latinName: 'Musculus coracobrachialis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Hakenarmmuskel zieht vom Rabenschnabelfortsatz des Schulterblatts zur Innenseite des Oberarms. Er liegt tief unter dem Bizeps.',
    facts: [
      'Führt den Arm nach vorn (Anteversion) und an den Körper heran (Adduktion).',
      'Der Nervus musculocutaneus durchbohrt den Muskel – Leitstruktur in der Achselhöhle.',
      'Wird vom Nervus musculocutaneus versorgt.',
    ],
    color: '#93302f',
  },
  {
    id: 'musculi_intercostales',
    name: 'Zwischenrippenmuskeln',
    latinName: 'Musculi intercostales und Musculus transversus thoracis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die Zwischenrippenmuskeln füllen die Räume zwischen den Rippen in drei Schichten und halten die Brustwand beweglich und stabil.',
    facts: [
      'Äußere Zwischenrippenmuskeln heben die Rippen (Einatmung), innere und innerste senken sie (Ausatmung).',
      'In der Rinne unter jeder Rippe verlaufen Vene, Arterie und Nerv (Merkwort „VAN“ von oben nach unten).',
      'Der Musculus transversus thoracis auf der Innenseite der vorderen Brustwand zieht die Rippenknorpel nach unten.',
    ],
    color: '#9b3e3a',
  },
  {
    id: 'serratus_posterior',
    name: 'Hintere Sägemuskeln',
    latinName: 'Musculi serratus posterior superior et inferior',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die beiden hinteren Sägemuskeln liegen unter den Rautenmuskeln und dem breiten Rückenmuskel und setzen an den Rippen an.',
    facts: [
      'Der obere hebt die oberen Rippen, der untere senkt die unteren Rippen und fixiert sie bei der Ausatmung.',
      'Beide sind schwache Atemhilfsmuskeln.',
      'Werden von den Interkostalnerven versorgt.',
    ],
    color: '#873035',
  },
  {
    id: 'splenius',
    name: 'Riemenmuskel',
    latinName: 'Musculus splenius capitis et cervicis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Riemenmuskel zieht von den Dornfortsätzen der unteren Hals- und oberen Brustwirbel schräg nach oben zum Schädel und zu den oberen Halswirbeln.',
    facts: [
      'Streckt Kopf und Halswirbelsäule; einseitig dreht und neigt er den Kopf zur gleichen Seite.',
      'Bedeckt wie ein Verband („Splenium“) die tieferen Nackenmuskeln.',
      'Wird von hinteren Ästen der Spinalnerven C2–C5 versorgt.',
    ],
    color: '#8f3b32',
  },
  {
    id: 'semispinalis',
    name: 'Halbdornmuskel',
    latinName: 'Musculus semispinalis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Halbdornmuskel gehört zur autochthonen Rückenmuskulatur und zieht von den Querfortsätzen zu den Dornfortsätzen weiter oben; sein Kopfanteil reicht bis zum Hinterhaupt.',
    facts: [
      'Gliedert sich in Semispinalis capitis, cervicis und thoracis.',
      'Streckt Hals- und Brustwirbelsäule und den Kopf; einseitig dreht er zur Gegenseite.',
      'Der Semispinalis capitis bildet den kräftigen Wulst beiderseits der Nackenmitte.',
    ],
    color: '#7f2c2c',
  },
  {
    id: 'musculi_breves_dorsi',
    name: 'Kurze Rückenmuskeln',
    latinName: 'Musculi rotatores, interspinales, intertransversarii und levatores costarum',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die kurzen tiefen Rückenmuskeln überspannen nur ein bis zwei Wirbelsegmente und sind für Feinbewegungen und Stabilisierung der Wirbelsäule wichtig.',
    facts: [
      'Rotatoren drehen die Wirbel, Interspinales strecken, Intertransversarii neigen zur Seite, Levatores costarum heben die Rippen.',
      'Sie sind reich an Muskelspindeln und melden die Stellung der Wirbelsäule an das Gehirn.',
      'Der Musculus multifidus gehört funktionell dazu, ist im Quelldatensatz aber nicht enthalten.',
    ],
    color: '#76282d',
  },
  {
    id: 'musculi_suboccipitales',
    name: 'Subokzipitale Muskeln',
    latinName: 'Musculi suboccipitales',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die kurzen Nackenmuskeln zwischen Hinterhaupt, Atlas und Axis stellen die Kopfgelenke fein ein und halten den Kopf im Gleichgewicht.',
    facts: [
      'Dazu gehören Musculus rectus capitis posterior major und minor sowie obliquus capitis superior und inferior.',
      'Sie umgrenzen das Trigonum arteriae vertebralis, durch das die Vertebralarterie zieht.',
      'Enthalten besonders viele Muskelspindeln; Verspannungen können Spannungskopfschmerz auslösen.',
    ],
    color: '#822a33',
  },
  {
    id: 'musculi_praevertebrales',
    name: 'Prävertebrale Halsmuskeln',
    latinName: 'Musculi longus colli, longus capitis, rectus capitis anterior et lateralis',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die tiefen vorderen Halsmuskeln liegen direkt vor der Halswirbelsäule hinter Rachen und Speiseröhre. Sie beugen Kopf und Halswirbelsäule.',
    facts: [
      'Der Musculus longus colli beugt und rotiert die Halswirbelsäule, der Longus capitis beugt den Kopf.',
      'Sie liegen in der Lamina prevertebralis der Halsfaszie.',
      'Werden von Ästen des Plexus cervicalis und brachialis versorgt.',
    ],
    color: '#8b3338',
  },
  {
    id: 'scaleni',
    name: 'Treppenmuskeln',
    latinName: 'Musculi scaleni (anterior, medius, posterior)',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die drei Treppenmuskeln ziehen von den Querfortsätzen der Halswirbel zu den obersten Rippen.',
    facts: [
      'Heben die oberen Rippen (Atemhilfsmuskeln) und neigen die Halswirbelsäule zur Seite.',
      'Zwischen Scalenus anterior und medius (Skalenuslücke) ziehen der Plexus brachialis und die Arteria subclavia – Engstelle beim Skalenus-Syndrom.',
      'Die Vena subclavia verläuft vor dem Scalenus anterior; der Nervus phrenicus liegt auf ihm.',
    ],
    color: '#903a3a',
  },
  {
    id: 'musculi_infrahyoidei',
    name: 'Untere Zungenbeinmuskeln',
    latinName: 'Musculi infrahyoidei',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die vier Muskeln unterhalb des Zungenbeins (Musculus sternohyoideus, omohyoideus, sternothyroideus und thyrohyoideus) liegen als dünne Bänder vor Kehlkopf und Schilddrüse.',
    facts: [
      'Ziehen das Zungenbein und den Kehlkopf nach unten, etwa beim Schlucken und Sprechen.',
      'Werden von der Ansa cervicalis des Plexus cervicalis versorgt.',
      'Die Schilddrüse liegt unter diesen „Zungenbeinmuskeln“, ein wichtiger Zugang bei Operationen.',
    ],
    color: '#833037',
  },
  {
    id: 'musculi_suprahyoidei',
    name: 'Obere Zungenbeinmuskeln',
    latinName: 'Musculi suprahyoidei',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die Muskeln oberhalb des Zungenbeins bilden den Mundboden: Musculus digastricus, mylohyoideus, geniohyoideus und stylohyoideus.',
    facts: [
      'Heben das Zungenbein beim Schlucken und senken bei fixiertem Zungenbein den Unterkiefer (Mundöffnung).',
      'Der Musculus mylohyoideus bildet das Diaphragma oris, den muskulären Mundboden.',
      'Versorgung: Nervus mylohyoideus (Trigeminus), Nervus facialis und Plexus cervicalis.',
    ],
    color: '#8a2f40',
  },
  {
    id: 'rotatores_coxae',
    name: 'Tiefe Hüftrotatoren',
    latinName: 'Musculi piriformis, obturatorius internus et externus, gemelli, quadratus femoris',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die tiefen Hüftmuskeln liegen unter dem großen Gesäßmuskel und drehen den Oberschenkel nach außen. Sie zentrieren außerdem den Hüftkopf in der Pfanne.',
    facts: [
      'Der Musculus piriformis ist Leitstruktur: Der Nervus ischiadicus verläuft meist darunter (Piriformis-Syndrom).',
      'Dazu gehören obturatorius internus und externus, gemellus superior und inferior sowie quadratus femoris.',
      'Stabilisieren das Becken beim Einbeinstand.',
    ],
    color: '#7d2a2f',
  },
  {
    id: 'gluteus_minimus',
    name: 'Kleiner Gesäßmuskel',
    latinName: 'Musculus gluteus minimus',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der kleine Gesäßmuskel liegt unter dem mittleren Gesäßmuskel und entspringt der Außenfläche des Darmbeins. Er setzt am großen Rollhügel an.',
    facts: [
      'Spreizt (Abduktion) das Bein und stabilisiert gemeinsam mit dem Gluteus medius das Becken beim Gehen.',
      'Bei Ausfall kommt es zum Trendelenburg-Hinken (Absinken des Beckens zur gesunden Seite).',
      'Wird vom Nervus gluteus superior versorgt.',
    ],
    color: '#8c2f33',
  },
  {
    id: 'tensor_fasciae_latae',
    name: 'Schenkelbindenspanner',
    latinName: 'Musculus tensor fasciae latae',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Der Schenkelbindenspanner entspringt an der Spina iliaca anterior superior und spannt den Tractus iliotibialis an der Außenseite des Oberschenkels.',
    facts: [
      'Beugt und spreizt die Hüfte und stabilisiert das Knie über den Tractus iliotibialis.',
      'Überlastung des Tractus iliotibialis führt zum „Läuferknie“ (ITB-Syndrom).',
      'Wird vom Nervus gluteus superior versorgt.',
    ],
    color: '#b04d3d',
  },
  {
    id: 'beckenboden',
    name: 'Beckenbodenmuskeln',
    latinName: 'Musculus levator ani und Musculus coccygeus',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Der Beckenboden verschließt das Becken nach unten wie eine muskuläre Schale und trägt die Beckenorgane.',
    facts: [
      'Der Levator ani besteht aus Musculus puborectalis, pubococcygeus und iliococcygeus.',
      'Der Puborectalis bildet eine Schlinge um das Rektum und ist wichtig für die Stuhlkontinenz.',
      'Schwäche (z. B. nach Geburten) kann zu Inkontinenz oder Organsenkung führen.',
    ],
    color: '#7a2b34',
  },
  {
    id: 'musculi_profundi_cruris',
    name: 'Tiefe Wadenmuskeln',
    latinName: 'Musculi tibialis posterior, flexor digitorum longus, flexor hallucis longus et popliteus',
    system: 'Muskelsystem',
    muscleLayer: 'deep',
    exploreOnly: true,
    description:
      'Die tiefe Beugergruppe des Unterschenkels liegt unter Gastrocnemius und Soleus an Schienbein, Wadenbein und Zwischenknochenmembran.',
    facts: [
      'Musculus tibialis posterior supiniert und senkt den Fuß und stützt das Längsgewölbe.',
      'Flexor digitorum longus und flexor hallucis longus beugen die Zehen; ihre Sehnen laufen hinter dem Innenknöchel in der Fußsohle.',
      'Der Musculus popliteus „entriegelt“ das gestreckte Knie durch leichte Innenrotation.',
    ],
    color: '#84282e',
  },
  {
    id: 'fibulares',
    name: 'Wadenbeinmuskeln',
    latinName: 'Musculi fibulares (peronei) longus et brevis',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Die beiden Wadenbeinmuskeln liegen an der Außenseite des Unterschenkels und führen ihre Sehnen hinter dem Außenknöchel zum Fuß.',
    facts: [
      'Heben den äußeren Fußrand (Pronation) und senken den Fuß (Plantarflexion).',
      'Der Fibularis longus kreuzt unter der Fußsohle und stützt das Quergewölbe.',
      'Werden vom Nervus fibularis superficialis versorgt; bei Umknickverletzungen oft mitbetroffen.',
    ],
    color: '#b34e3e',
  },
  {
    id: 'extensores_cruris',
    name: 'Zehenstrecker des Unterschenkels',
    latinName: 'Musculi extensor digitorum longus, extensor hallucis longus et fibularis tertius',
    system: 'Muskelsystem',
    muscleLayer: 'superficial',
    exploreOnly: true,
    description:
      'Zusammen mit dem vorderen Schienbeinmuskel bilden sie die Streckergruppe an der Vorderseite des Unterschenkels.',
    facts: [
      'Strecken Zehen bzw. Großzehe und heben den Fuß (Dorsalextension).',
      'Der Fibularis tertius pronatiert den Fuß leicht.',
      'Werden vom Nervus fibularis profundus versorgt; bei Lähmung droht ein Fallfuß.',
    ],
    color: '#a94b3d',
  },
  // ── Lungengewebe ───────────────────────────────────────────────
  {
    id: 'pulmo_gewebe',
    name: 'Lungengewebe (vereinfacht)',
    latinName: 'Parenchyma pulmonis',
    system: 'Atmungssystem',
    description:
      'Das Lungengewebe füllt die beiden Brustkorbhälften aus. Das Modell ist eine vereinfachte Hülle um den Bronchial- und Gefäßbaum – das Quelldatenset enthält kein echtes Lungengewebe, die Form (z. B. Herzbucht, Lappenspalten) ist deshalb nicht genau.',
    facts: [
      'Die rechte Lunge hat drei Lappen (Ober-, Mittel-, Unterlappen), die linke zwei (Ober-, Unterlappen).',
      'Die Lunge ist vom Lungenfell (Pleura visceralis) überzogen, das im Pleuraspalt gleitet.',
      'Die linke Lunge hat eine Aussparung für das Herz (Incisura cardiaca).',
    ],
    color: '#e8a8a8',
    exploreOnly: true,
  },
]

export const modelOnlyStructures: AnatomyStructure[] = entries.map((e) => ({ ...e, placeholderMeshes: [] }))
