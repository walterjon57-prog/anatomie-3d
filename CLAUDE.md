# CLAUDE.md – Anatomie 3D

## Projektziel
Interaktive 3D-Anatomie-Lernplattform im Browser. Nutzer:innen erkunden anatomische
Strukturen (Skelett, Organe, …) in einer 3D-Szene, klicken sie an und erhalten
Lerninhalte. Geplant sind Nutzerkonten mit Lernfortschritt und ein KI-Tutor.

## Tech-Stack
- **Frontend:** React + TypeScript, gebaut mit Vite
- **3D:** Three.js über `@react-three/fiber` (Rendering) und `@react-three/drei` (Helfer wie `OrbitControls`, `useCursor`, `ContactShadows`)
- **Später:** Supabase (Auth, Nutzerkonten, Lernfortschritt), KI-Tutor-Schnittstelle (eigene API-Schicht, Claude-Modelle)

## Sprache
- Die **Benutzeroberfläche ist komplett auf Deutsch** (Texte, Labels, Fehlermeldungen).
- Code (Bezeichner, Dateinamen) auf Englisch; Kommentare dürfen Deutsch sein.

## Arbeitsregeln
- **Schrittweise arbeiten:** Ein Schritt nach dem anderen, jeder Schritt lauffähig.
- **Kurz erklären,** was getan wird und warum, bevor bzw. während es umgesetzt wird.
- **Saubere, modulare Struktur:** kleine, fokussierte Komponenten; Daten von Darstellung trennen.
- Keine Geheimnisse (API-Keys, Supabase-Keys) ins Repo – nur über `.env.local` (nicht eingecheckt).

## Projektstruktur
```
src/
  main.tsx              Einstiegspunkt
  App.tsx               Layout und Moduswahl (Erkunden / Quiz), verbindet Zustand und Ansicht
  components/
    scene/              Alles innerhalb des <Canvas> (Szene, Licht, Modell-Laden, Strukturen)
    ui/                 Normale React-UI (Seitenleiste, Info-/Quiz-Panel, Kopfzeile, Ladeanzeige)
  data/                 Anatomie-Inhalte (structures.ts) und Modellquelle (modelSource.ts)
  state/                Zustand als Hooks (useAnatomyState: Auswahl/Sichtbarkeit, useQuiz: Quiz-Ablauf, useTutor: Tutor-Chat)
  types/                Gemeinsame TypeScript-Typen
  utils/                Reine Hilfsfunktionen (Suche, Geometrie, Quiz-Generator) mit Tests daneben (*.test.ts)
  test/                 Test-Hilfen (Struktur-Fabrik, Seed-Zufall, lokale Datumsangaben)
supabase/functions/    Edge Functions (Deno), z. B. tutor
scripts/                Node-Skripte (z. B. GLB-Generator), laufen mit `node *.ts`
public/models/          GLB-Modelle
```


## 3D-Modelle
- Die geladene Datei steht in `src/data/modelSource.ts` (`null` = nur Platzhalter).
- Zuordnung: Knotenname im GLB = `structure.modelNode ?? structure.id`. Alle Meshes unter dem Knoten gehören zur Struktur.
- Fehlt die Datei oder ein Knoten, zeigt die App automatisch `placeholderMeshes` (mit Konsolenwarnung).
- Die Struktur-Farbe ersetzt die Materialien des Modells (für einheitliche Hervorhebung).
- Lizenz beachten: Bei CC-BY-SA-Modellen `attribution` in `modelSource` setzen – sie wird in der Ansicht angezeigt.
- Aktuell: `bodyparts3d.glb` (BodyParts3D, CC BY 4.0, Namensnennung steht in `modelSource`), erzeugt mit `npm run models:bodyparts3d -- <obj-ordner> <partof_element_parts.txt> [<isa-obj-ordner> <isa_element_parts.txt>]` (die beiden isa-Argumente liefern die Muskeln; ohne sie werden diese übersprungen). Quelle: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html (partof_BP3D_4.0_obj_99.zip + partof_element_parts.txt; für Muskeln zusätzlich isa_BP3D_4.0_obj_99.zip + isa_element_parts.txt, ca. 143 MB). Zuordnung Struktur → FMA-Konzept steht in `scripts/build-bodyparts3d-glb.ts`. Die Lunge besteht dort nur aus Bronchial-/Gefäßbaum (kein Lungengewebe); `pulmo_gewebe` ist deshalb eine aus dem Baum berechnete, geglättete Hülle (`hullGroups` in `MAPPING`, `exploreOnly`, im Infopanel als „vereinfacht“ gekennzeichnet).
  Strukturen ohne Platzhalter (nur im Modell, z. B. Rippen, Hand-/Fußknochen (je Wurzel/Mittel/Glieder), Leber, Gehirn) stehen in `src/data/structuresModelOnly.ts`. Muskeln (51 Gruppen, je Schicht `muscleLayer: 'superficial' | 'deep'`: 23 oberflächliche wie Deltamuskel, Quadrizeps, Unterarmbeuger/-strecker, Hand- und Fußmuskeln; 28 tiefe wie Rotatorenmanschette, Rückenstrecker, Halbdornmuskel, Subokzipitale, Scaleni, Zungenbeinmuskeln, tiefe Hüftrotatoren, Beckenboden, tiefe Wadenmuskeln, tiefe Unterarmbeuger/-strecker) haben `exploreOnly: true`: im Erkunden-Modus anfangs ausgeblendet (sie verdecken sonst alles), nicht im Körper-Quiz (`quizStructures` in `structures.ts`), aber im Muskel-Quiz; Quelle `source: 'isa'` in `MAPPING`. Gefäße (13 Gruppen, z. B. Hohlvenen, Herzkranz-, Hals-, Arm- und Beinarterien, Pfortader), Nerven (Rückenmark, Kleinhirn, Hirnstamm; Großhirn ohne diese beiden) und Gelenke/Bänder (Bandscheiben, Rippenknorpel, Kniescheibe, Retinaculum flexorum, Lig. plantare longum; System `Gelenke und Bänder`) stehen ebenfalls in `structuresModelOnly.ts`. BodyParts3D enthält keine Knie-/Schulterbänder, Gelenkkapseln oder peripheren Nerven – dafür wäre eine andere Quelle nötig. Damit sich Strukturen nicht überlagern, schließen `excludeFma`/`excludeNamePattern` Teile anderer Strukturen aus (z. B. Bandscheiben aus `columna`). Nicht in BodyParts3D enthalten: innerer schräger, querer und gerader Bauchmuskel, Lendenviereckmuskel, Multifidus, Latissimus dorsi – tiefe Bauchmuskulatur fehlt daher. Das GLB ist unkomprimiert ca. 88 MB (nach `models:compress` ca. 9,3 MB; 105 Strukturen; Hand und Fuß sind in je drei Gruppen mit Knochen beider Seiten geteilt).
- Fallback/Test: `placeholder-body.glb` (`npm run models:placeholder`).

## Hervorhebung in der 3D-Szene
Die Szene bekommt eine Map `ID → 'selected' | 'correct' | 'wrong'` plus `dimOthers`.
Erkunden: Auswahl = blau. Quiz: gesuchte Struktur = grün, fälschlich gewählte = rot.
Neue Modi sollen dieselbe Schnittstelle nutzen statt eigene Sonderfälle in der Szene.

## Hinweise
- Kein drei-`<Html>` innerhalb des Canvas für Overlays – verursacht beim Aus-/Einhängen React-Fehler.
  UI-Overlays als normales DOM über dem Canvas (z. B. `LoadingOverlay` mit `useProgress`).

## Befehle
- `npm run dev` – Entwicklungsserver (http://localhost:5173)
- `npm run build` – Typprüfung + Produktions-Build
- `npm run lint` – oxlint
- `npm test` – Vitest (Umgebung `node`, Dateien `src/**/*.test.ts`); `npm run test:watch` im Beobachtungsmodus
- `npm run models:placeholder` – Test-GLB aus den Platzhalter-Daten neu erzeugen
- `npm run models:bodyparts3d -- <obj-ordner> <tabelle>` – GLB aus BodyParts3D-Teilen bauen
- `npm run models:compress` – GLB vereinfachen (Ziel 50 % der Dreiecke, `--error 0.001`, Knotennamen bleiben erhalten) und mit Meshopt komprimieren (10,2 MB → 5,4 MB, 2,4 → 1,2 Mio. Dreiecke). **Nur einmal direkt nach dem Neubau ausführen** – nicht idempotent, ein zweiter Lauf vereinfacht erneut. drei/drei-drei dekodieren Meshopt automatisch (`useGLTF`), kein eigener Decoder nötig.

## Tests und CI
- Reine Funktionen in `utils/` und Inhaltsdaten in `data/` bekommen Tests in `*.test.ts` direkt daneben.
- Zufall immer über den `rng`-Parameter mit `seededRng` aus `src/test/fixtures.ts` – Tests müssen reproduzierbar sein.
- Datumsangaben in Tests als lokale Zeit (`localNoon`), nie als feste UTC-Strings – CI läuft in UTC, lokal in Europe/Berlin.
- `data/data.test.ts` prüft die Inhalte (eindeutige IDs, Pflichtfelder, Schwierigkeitsstufen kumulativ, je Stufe ≥ 4 Strukturen). Neue Strukturen müssen ihn bestehen.
- CI: `.github/workflows/ci.yml` führt bei Push auf `main` und bei Pull Requests `npm ci`, Lint, Tests und Build aus (Node-Version aus `.nvmrc`).

## Roadmap
31. ✅ Offline-Betrieb: `public/sw.js` (Registrierung in `main.tsx`, nur im Produktions-Build) merkt Oberfläche, Skripte und das 3D-Modell: Seiten zuerst über das Netz, alles andere sofort aus dem Cache und im Hintergrund aktualisiert; nur gleiche Herkunft (Supabase läuft am Cache vorbei, Anmeldung und Tutor brauchen also Netz). Bei Verhaltensänderungen `VERSION` in `sw.js` erhöhen. Erster Start braucht Netz; ab dem zweiten Laden läuft die App offline. Test: `npm run build`, `npm run preview` (Eintrag `anatomie-3d-preview` in `.claude/launch.json`).
30. ✅ Ursprung und Ansatz (Erkunden-Modus): Wählt man einen Muskel mit Eintrag in `data/muscleAttachments.ts` (aktuell 46 Muskeln; Knochen-ID, Bezeichnung, Näherungskoordinate `point` für die rechte Seite, optional `radius`), färbt die Szene die Stelle direkt auf dem Knochen: Ursprung grün `#10B981`, Ansatz amber `#F59E0B`. Die Koordinate rastet auf den nächsten Knochen-Eckpunkt ein, `collectPatch` (`utils/attachments.ts`) macht daraus eine Dreiecksfläche; links wird automatisch gespiegelt (Punkte mit |x| < 0,04 nicht). Beteiligte Knochen werden mit eingeblendet (auch bei Auto-Isolieren, Highlight `attachment`), der Muskel wird halbtransparent (`selected-ghost`). Im Infopanel: Legende mit Knochen und Stelle plus Schalter „Im Modell zeigen“ (`showAttachments`, gemerkt). Neue Muskeln: Eintrag ergänzen; `data.test.ts` prüft IDs. Koordinaten sind Schätzungen – Abstand zum Knochen prüfen (Zonen mit > 0,04 sind aufgefallen und korrigiert). Die Muskeln sind Gruppen, Ursprung/Ansatz gelten je Gruppe (z. B. Quadrizeps: alle vier Köpfe).
29. ✅ Mehr Sichtfläche (Erkunden-Modus): Deckkraft, Auseinanderziehen, Auto-Isolieren und Schnitt stecken hinter dem Schalter „Werkzeuge“ (standardmäßig eingeklappt, Punkt am Schalter zeigt ein aktives Werkzeug); „☰ Strukturen“, „Beschriftungen“ und „Werkzeuge“ sitzen in einer Leiste (`viewport-tools`). Das Infopanel unten hat eine klappbare Kopfleiste (mobil startet es kompakt mit Namen). Gemeinsame Komponente `Collapsible` (CSS-Grid-Animation, eingeklappt `inert` + `pointer-events: none`, damit Gesten aufs Modell durchgehen).
28. ✅ Veröffentlichung: GitHub Pages über `.github/workflows/pages.yml` (Build mit `VITE_BASE=/<repo>/`, Modell-URL über `import.meta.env.BASE_URL`); Web-App-Manifest und Apple-Icons für „Zum Home-Bildschirm“ auf dem iPhone. Supabase-Zugangsdaten müssten als Repository-Secrets `VITE_SUPABASE_*` in den Build – ohne sie läuft die Seite ohne Konten.
27. ✅ „Fortschritt zurücksetzen“ in der Pfadliste leert die abgeschlossenen Pfade (`clearCompleted` in `usePath`).
26. ✅ „Als Karteikarten“ auf dem letzten Pfad-Schritt: Runde nur über die Pfad-Strukturen (`useFlashcards.startWith`).
25. ✅ Pfad abfragen: auf dem letzten Pfad-Schritt startet „Pfad abfragen“ ein Quiz nur über die Pfad-Strukturen (`useQuiz.startWith`, `custom` ersetzt den Bereich in der Szene).
24. ✅ Lernpfad-Fortschritt: erreicht ein Pfad den letzten Schritt, gilt er als abgeschlossen (`completedPaths` in `localStorage` über `usePersistedState`, Haken und Zähler in der Pfadliste).
23. ✅ Lernpfade (Reiter „Lernpfade“, `AppMode` `paths`): geführte Touren (10 Pfade: Herz und Kreislauf, Atmung, Schulter und Arm, Wirbelsäule und Rücken, Verdauung, Hüfte und Bein, Gehirn und Rückenmark, Becken und Harnwege, Hand und Fuß, Kopf und Hals) in `data/learningPaths.ts` (Schritt = `structureId` + erklärender Satz). Szene zeigt nur die Pfad-Strukturen (`getPathStructures`), aktueller Schritt hervorgehoben, Kamera fährt mit. Hook `usePath`, Panel `PathPanel` (Zurück/Weiter, Pfeiltasten, Schritt-Punkte). Neue Pfade: nur Eintrag in `learningPaths` ergänzen, `data.test.ts` prüft IDs. Nichts wird gespeichert.
22. ✅ Karteikarten-Modus (Reiter „Karteikarten“, `AppMode` `cards`): Struktur ist im Modell markiert (Kamera fährt zu), „Umdrehen“ zeigt Name, lateinischen Namen und Fakten, danach „Gewusst“/„Nochmal“ (Tasten Leertaste, 1, 2). Nicht Gewusstes kommt nach `REPEAT_GAP` Karten wieder (`utils/flashcards.ts`, Hook `useFlashcards`, Panel `FlashcardPanel`). Bereich/Schwierigkeit wie im Quiz (gleiche gemerkten Einstellungen). Nichts wird gespeichert (kein Einfluss auf Fortschritt/Wiederholungsintervalle).
21. ✅ Einstellungen merken: `usePersistedState` (`state/`, `localStorage`, Schlüssel `anatomie3d.*`) speichert Beschriftungen, Deckkraft sowie Quiz-Schwierigkeit und -Bereich. Schnitt/Auseinanderziehen bewusst nicht.
20. ✅ Auto-Einzelansicht (Erkunden-Modus): Bei Auswahl ist nur die gewählte Struktur sichtbar (`visibleForSelection` in `utils/visibility.ts`, abgeleitet – `hiddenIds` bleibt unverändert; Schalter „Auto-Isolieren“ in `SectionControls`, `autoIsolate` in `useAnatomyState`). Esc/„Alle wieder anzeigen"/Abwählen zeigt wieder alle. Bei Auto-Einzelansicht gilt „Nur ausgewählte“ fest für das Auseinanderziehen; Teile nahe der Körpermitte wandern nach vorn (`MIN_DIRECTION_DISTANCE`).
19. ✅ Einzeln betrachten und gezielt auseinanderziehen (Erkunden-Modus): Button „Einzeln betrachten“ im Infopanel und in `SectionControls` isoliert die ausgewählte Struktur (`isolate`/`exitIsolation` in `useAnatomyState` merken und stellen den vorherigen Sichtbarkeitszustand wieder her; Esc oder „Alle wieder anzeigen“ beendet; Kamera fährt per `refocusKey` erneut zu). Explosion hat den Modus „Alle Strukturen“/„Nur ausgewählte“ (`ExplodeScope`, `explodeAmountFor` in `utils/sectionView.ts`).
18. ✅ Schnitt- und Explosionsansicht (Erkunden-Modus): Panel `SectionControls` unter dem Deckkraft-Regler. „Auseinanderziehen“ (0–100 %) verschiebt jede Struktur vom Körpermittelpunkt weg (`explodeOffset` in `utils/sectionView.ts`, Prop `explode` an `AnatomyScene` → `AnatomyPart`, Mittelpunkt aus der Bounding Box). „Schnitt“ (Horizontal/Sagittal/Frontal + Regler + „Seite wechseln“) setzt eine globale Clipping-Ebene am Renderer (`SectionClip` in `AnatomyScene`, Prop `section`; Wertebereiche in `CLIP_RANGE`). Nur im Erkunden-Modus aktiv.
17. ✅ Tiefe Muskulatur: 24 neue Muskelgruppen und Schichten-Steuerung. Sidebar: Zeile „Muskelschichten“ (Oberflächliche/Tiefe Muskulatur je mit Ein-/Ausblenden und „Nur“; `setLayerVisibility`/`showOnlyLayer` in `useAnatomyState`), Muskelsystem in der Liste in zwei Abschnitte geteilt. Quiz-Bereiche `muscles` (oberflächlich) und `muscles_deep` (tief), damit tiefe Muskeln nicht von oberflächlichen verdeckt werden. Unterarmbeuger/-strecker sind in oberflächliche und tiefe Schicht aufgeteilt.
16. ✅ Qualität: Vitest-Tests für Quiz-Generator, Gewichtung, Wiederholung/Streak, Fortschritt, Suche und Inhaltsdaten; CI-Workflow (Lint, Tests, Build)
15. ✅ Lernmotivation im Dashboard (`utils/learning.ts`, alles aus `quiz_answers` abgeleitet, kein Schema-Update): Lernstreak (Tage in Folge), Tagesziel (5/10/20/30 Fragen, in `localStorage`), Wiederholungsintervalle 1/3/7/14/30 Tage (Fehler → zurück auf 1 Tag); Button „Fällige wiederholen“ startet ein Quiz mit `computeDueWeights`
14. ✅ Mobil/Touch (Breakpoint 720 px, `pointer: coarse`): Seitenleiste ist mobil eine Schublade (Button „☰ Strukturen“, `sidebarOpen` in `App.tsx`, schließt bei Auswahl), Info-/Quiz-/Tutor-Panel als Karte am unteren Rand, größere Trefferflächen, `100dvh`, `touch-action: none` am Canvas (OrbitControls: ein Finger drehen, zwei Finger zoomen/verschieben), Touch-Hinweise statt Maus-Hinweise
0b. ✅ Muskel-Quiz: Bereich „Körper“/„Muskeln“ im Quiz-Panel (`QuizScope`, `getQuizStructures` in `data/quizScope.ts`); im Muskel-Quiz zeigt die Szene nur das Muskelsystem (alle 27 Muskeln), ohne Schwierigkeitsstufen
0. ✅ Muskelmodelle: 25 Muskelgruppen aus BodyParts3D (isa-Satz), anfangs ausgeblendet; über Systemebene „Muskel“ → „Nur“ sichtbar
1. ✅ Grundgerüst: 3D-Szene, Kamera-Steuerung, anklickbares Platzhaltermodell mit Infopanel
2. ✅ GLB-Ladestrecke mit Platzhalter-Fallback, Strukturen ein-/ausblenden, Suche
   - erledigt: echte anatomische Modelle (BodyParts3D, CC BY 4.0) eingebunden, siehe „3D-Modelle“
3. ✅ Quiz-Modus: „Finde die Struktur“ (Klick im Modell) und „Was ist das?“ (Multiple Choice), Rückmeldung, Auswertung
4. ✅ Supabase: Konten & Lernfortschritt (E-Mail/Passwort, Quiz-Antworten werden gespeichert)
   - Einrichtung: `supabase/schema.sql` im Supabase-SQL-Editor ausführen, `.env.example` → `.env.local` füllen; ohne Zugangsdaten läuft die App ohne Konten
5. ✅ KI-Tutor: Chat im Erkunden-Modus (nur angemeldet), Kontext = gewählte Struktur
   - Backend: Supabase Edge Function `supabase/functions/tutor` ruft die Claude-API auf; Key nur als Secret
   - Einrichtung: `supabase functions deploy tutor` und `supabase secrets set ANTHROPIC_API_KEY=…` (optional `TUTOR_MODEL`)
6. ✅ Schwächen üben: Quiz gewichtet Strukturen nach Lernfortschritt (`computeStructureWeights` in `utils/progress.ts`, `weights` in `createQuiz`); Schalter im Quiz-Panel und Button „Schwächen üben“ im Dashboard (nur angemeldet)
7. ✅ Systemebenen: Chip-Leiste oben in der Seitenleiste (System ein-/ausblenden mit Zähler, „Nur“ = nur dieses System zeigen; `showOnlySystem` in `useAnatomyState`)
9. ✅ Beschriftungen: Schalter „Beschriftungen an/aus“ im Erkunden-Modus (`LabelProjector` projiziert die Mittelpunkte per `useFrame` auf den Bildschirm und setzt die Position der DOM-Labels aus `StructureLabels` direkt; Prop `showLabels` an `AnatomyScene`). Überlappende Labels werden ausgedünnt (gewählte Struktur hat Vorrang). Paarige Strukturen (Speiche, Elle …) werden an der Seite mit mehr Vertices verankert (`getLabelAnchor` in `utils/labelAnchor.ts`: Lücke um die Mitte → eine Seite). Verdeckungsprüfung: Strahl von der Kamera zum Anker (`isOccluded` in `LabelProjector`); liegt eine andere Struktur davor, wird das Label ausgeblendet (gewählte Struktur ausgenommen). Gedrosselt: ein Strahl pro Frame, Neuprüfung bei Kamerabewegung oder nach 1 s. Bekannt: Anker liegt im Strukturzentrum, daher kann ein Label bei Hohlstrukturen (Rippenkorb) nach Perspektive wechseln.
8. ✅ Kamera-Fokus: Bei Auswahl im Erkunden-Modus fährt die Kamera sanft auf die Struktur zu (`CameraFocus` in `components/scene`, Prop `focusId` an `AnatomyScene`; Blickrichtung bleibt, Abstand passt sich der Größe an)
11. ✅ Isolieren: Button im Infopanel „Nur diese Struktur zeigen“ (`isolate` in `useAnatomyState`); sind Strukturen ausgeblendet, wird daraus „Alle wieder zeigen“
12. ✅ Deckkraft-Regler: Schieberegler unter „Beschriftungen“ im Erkunden-Modus (10–100 %, Prop `opacity` an `AnatomyScene`); wirkt auf alle nicht hervorgehobenen Strukturen, die Auswahl bleibt deckend
13. ✅ Mehr Lerninhalte: 22 neue Strukturen (Gefäße, Nerven, Bandscheiben/Rippenknorpel/Bänder, vereinfachtes Lungengewebe), siehe „3D-Modelle“
10. ✅ Quiz-Schwierigkeit: Stufen Einsteiger/Fortgeschritten/Experte (kumulativ) im Quiz-Panel; Zuordnung Struktur → Stufe in `src/data/difficulty.ts` (nicht aufgeführte = Stufe 2), `useQuiz.start(weights, difficulty)` filtert Fragen und Antwortoptionen auf die Stufe
