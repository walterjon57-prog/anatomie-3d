# Anatomie 3D

Interaktive 3D-Anatomie-Lernplattform im Browser. Anatomische Strukturen lassen sich drehen,
zoomen, durchsuchen, ein- und ausblenden und anklicken, um Lerninhalte anzuzeigen.

## Schnellstart

```bash
npm install
npm run dev
```

Anschließend http://localhost:5173 im Browser öffnen.

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Typprüfung und Produktions-Build |
| `npm run lint` | Code prüfen (oxlint) |
| `npm test` | Unit-Tests (Vitest) einmal ausführen; `npm run test:watch` im Beobachtungsmodus |
| `npm run models:placeholder` | Test-Modell `public/models/placeholder-body.glb` neu erzeugen |

## Technik

React, TypeScript, Vite, Three.js mit `@react-three/fiber` und `@react-three/drei`.
Geplant: Supabase für Nutzerkonten und Lernfortschritt sowie ein KI-Tutor.

Details zu Struktur, Regeln und Roadmap stehen in [CLAUDE.md](CLAUDE.md).
