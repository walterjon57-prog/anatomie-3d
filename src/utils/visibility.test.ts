import { describe, expect, it } from 'vitest'
import { isAutoIsolating, visibleForSelection } from './visibility'

const all = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
const ids = (list: { id: string }[]) => list.map((s) => s.id)

describe('visibleForSelection', () => {
  it('zeigt bei Auswahl und aktivem Auto-Isolieren nur die ausgewählte Struktur', () => {
    expect(ids(visibleForSelection(all, new Set(), 'b', true))).toEqual(['b'])
  })
  it('zeigt die ausgewählte Struktur auch, wenn sie sonst ausgeblendet ist', () => {
    expect(ids(visibleForSelection(all, new Set(['b']), 'b', true))).toEqual(['b'])
  })
  it('zeigt ohne Auswahl wieder alle nicht ausgeblendeten Strukturen', () => {
    expect(ids(visibleForSelection(all, new Set(['c']), null, true))).toEqual(['a', 'b'])
  })
  it('lässt bei pausiertem Auto-Isolieren alle sichtbaren Strukturen stehen', () => {
    expect(ids(visibleForSelection(all, new Set(['c']), 'b', false))).toEqual(['a', 'b'])
  })
  it('fällt bei unbekannter Auswahl auf die normale Sichtbarkeit zurück', () => {
    expect(ids(visibleForSelection(all, new Set(), 'x', true))).toEqual(['a', 'b', 'c'])
  })
})

describe('isAutoIsolating', () => {
  it('wirkt nur mit Schalter und Auswahl', () => {
    expect(isAutoIsolating(true, 'a')).toBe(true)
    expect(isAutoIsolating(true, null)).toBe(false)
    expect(isAutoIsolating(false, 'a')).toBe(false)
  })
})
