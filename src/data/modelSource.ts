import type { ModelSource } from '../types/anatomy'

/**
 * Welches 3D-Modell geladen wird.
 * - Datei nach `public/models/` legen und `url` anpassen.
 * - Knotennamen im Modell müssen den Struktur-IDs (oder `modelNode`) entsprechen.
 * - `null` → nur Platzhalter-Formen, kein Laden.
 *
 * Aktuell: BodyParts3D (`npm run models:bodyparts3d`). Zum Testen mit Platzhaltern
 * `/models/placeholder-body.glb` verwenden (`npm run models:placeholder`).
 */
export const modelSource: ModelSource | null = {
  url: `${import.meta.env.BASE_URL}models/bodyparts3d.glb`,
  attribution: 'BodyParts3D, © The Database Center for Life Science, lizenziert unter CC BY 4.0',
}
