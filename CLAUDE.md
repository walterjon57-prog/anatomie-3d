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
  App.tsx               Layout: Seitenleiste + 3D-Ansicht + Infopanel
  components/
    scene/              Alles innerhalb des <Canvas> (Szene, Licht, Modell-Laden, Strukturen)
    ui/                 Normale React-UI (Seitenleiste, Infopanel, Kopfzeile)
  data/                 Anatomie-Inhalte (structures.ts) und Modellquelle (modelSource.ts)
  state/                UI-Zustand als Hook (Auswahl, Sichtbarkeit)
  types/                Gemeinsame TypeScript-Typen
  utils/                Reine Hilfsfunktionen (Suche, Geometrie)
scripts/                Node-Skripte (z. B. GLB-Generator), laufen mit `node *.ts`
public/models/          GLB-Modelle
```
Später: `src/services/` (Supabase, KI-Tutor).

## 3D-Modelle
- Die geladene Datei steht in `src/data/modelSource.ts` (`null` = nur Platzhalter).
- Zuordnung: Knotenname im GLB = `structure.modelNode ?? structure.id`. Alle Meshes unter dem Knoten gehören zur Struktur.
- Fehlt die Datei oder ein Knoten, zeigt die App automatisch `placeholderMeshes` (mit Konsolenwarnung).
- Die Struktur-Farbe ersetzt die Materialien des Modells (für einheitliche Hervorhebung).
- Lizenz beachten: Bei CC-BY-SA-Modellen `attribution` in `modelSource` setzen – sie wird in der Ansicht angezeigt.
- Aktuell: Test-Modell `placeholder-body.glb`, erzeugt aus den Platzhaltern.

## Befehle
- `npm run dev` – Entwicklungsserver (http://localhost:5173)
- `npm run build` – Typprüfung + Produktions-Build
- `npm run lint` – oxlint
- `npm run models:placeholder` – Test-GLB aus den Platzhalter-Daten neu erzeugen

## Roadmap
1. ✅ Grundgerüst: 3D-Szene, Kamera-Steuerung, anklickbares Platzhaltermodell mit Infopanel
2. ✅ GLB-Ladestrecke mit Platzhalter-Fallback, Strukturen ein-/ausblenden, Suche
   - offen: echte anatomische Modelle einbinden (Quelle/Lizenz noch zu klären)
3. Lernmodus / Quiz
4. Supabase: Konten & Lernfortschritt
5. KI-Tutor
