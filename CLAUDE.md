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
  App.tsx               Layout: 3D-Ansicht + UI-Overlays
  components/
    scene/              Alles innerhalb des <Canvas> (Szene, Licht, Modelle)
    ui/                 Normale React-UI (Infopanel, Kopfzeile, …)
  data/                 Anatomie-Inhalte (Strukturen, Beschreibungen) als typisierte Daten
  types/                Gemeinsame TypeScript-Typen
  (Auswahlzustand liegt vorerst in App.tsx; bei Bedarf später eigener state/-Ordner)
```
Spätere Ordner: `src/services/` (Supabase, KI-Tutor), `public/models/` (GLB-Modelle).

## Befehle
- `npm run dev` – Entwicklungsserver (http://localhost:5173)
- `npm run build` – Typprüfung + Produktions-Build
- `npm run lint` – oxlint

## Roadmap
1. ✅ Grundgerüst: 3D-Szene, Kamera-Steuerung, anklickbares Platzhaltermodell mit Infopanel
2. Echte anatomische Modelle (GLB) laden, Strukturen ein-/ausblenden, Suche
3. Lernmodus / Quiz
4. Supabase: Konten & Lernfortschritt
5. KI-Tutor
