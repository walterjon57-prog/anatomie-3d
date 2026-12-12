import type { ModelSource } from '../types/anatomy'

/**
 * Welches 3D-Modell geladen wird.
 * - Datei nach `public/models/` legen und `url` anpassen.
 * - Knotennamen im Modell müssen den Struktur-IDs (oder `modelNode`) entsprechen.
 * - `null` → nur Platzhalter-Formen, kein Laden.
 *
 * Aktuell: aus den Platzhaltern erzeugtes Test-Modell (`npm run models:placeholder`).
 */
export const modelSource: ModelSource | null = {
  url: '/models/placeholder-body.glb',
}
