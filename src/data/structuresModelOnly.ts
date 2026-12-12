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
    description:
      'Das Zwerchfell ist ein kuppelförmiger Muskel zwischen Brust- und Bauchraum. Es ist der wichtigste Atemmuskel.',
    facts: [
      'Bei der Einatmung zieht es sich zusammen und flacht ab; die Lunge füllt sich.',
      'Durch das Zwerchfell ziehen Speiseröhre, Aorta und untere Hohlvene.',
      'Der Nervus phrenicus (C3–C5) steuert es – „C3, 4, 5 hält das Zwerchfell am Leben“.',
    ],
    color: '#a8553f',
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
    name: 'Gehirn',
    latinName: 'Encephalon',
    system: 'Nervensystem',
    description:
      'Das Gehirn ist die Steuerzentrale des Körpers. Es verarbeitet Sinneseindrücke, steuert Bewegungen und ist Sitz von Denken, Gedächtnis und Emotionen.',
    facts: [
      'Wiegt beim Erwachsenen etwa 1,3–1,5 kg.',
      'Gliedert sich in Großhirn, Zwischenhirn, Hirnstamm und Kleinhirn.',
      'Verbraucht rund 20 % des Sauerstoffs des Körpers, obwohl es nur etwa 2 % der Körpermasse ausmacht.',
    ],
    color: '#d8a5b3',
  },
]

export const modelOnlyStructures: AnatomyStructure[] = entries.map((e) => ({ ...e, placeholderMeshes: [] }))
