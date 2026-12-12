import { structures } from '../data/structures'

export interface TextSegment {
  text: string
  /** Gesetzt, wenn das Textstück den Namen einer Struktur enthält. */
  structureId?: string
}

/** Alle Strukturnamen, längste zuerst (damit „Großer Brustmuskel“ vor „Brust…“ greift). */
const names = structures
  .map((s) => ({ id: s.id, name: s.name }))
  .sort((a, b) => b.name.length - a.name.length)

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Nur ganze Wörter: davor und danach darf kein Buchstabe stehen („Herz“ nicht in „Herzkammer“).
const pattern = new RegExp(`(?<![\\p{L}])(${names.map((n) => escape(n.name)).join('|')})(?![\\p{L}])`, 'giu')

const idByName = new Map(names.map((n) => [n.name.toLowerCase(), n.id]))

/** Zerlegt einen Text in Stücke und markiert darin die Namen bekannter Strukturen. */
export function linkStructures(text: string): TextSegment[] {
  const segments: TextSegment[] = []
  let last = 0
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0
    if (start > last) segments.push({ text: text.slice(last, start) })
    segments.push({ text: match[0], structureId: idByName.get(match[0].toLowerCase()) })
    last = start + match[0].length
  }
  if (last < text.length) segments.push({ text: text.slice(last) })
  return segments
}
