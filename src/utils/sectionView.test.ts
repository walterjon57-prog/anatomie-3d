import { describe, expect, it } from 'vitest'
import { BODY_CENTER, MAX_EXPLODE_DISTANCE, explodeAmountFor, explodeOffset, planeEquation } from './sectionView'

describe('explodeOffset', () => {
  it('verschiebt vom Mittelpunkt weg, proportional zum Regler', () => {
    const o = explodeOffset([1, 1.5, 0], 0.5)
    expect(o[0]).toBeCloseTo(0.5 * MAX_EXPLODE_DISTANCE)
    expect(o[1]).toBeCloseTo(0)
  })
  it('lässt Teile bei Regler 0 stehen', () => {
    expect(explodeOffset([1, 2, 3], 0)).toEqual([0, 0, 0])
  })
  it('schiebt Teile nahe der Körpermitte nach vorn statt sie stehen zu lassen', () => {
    const o = explodeOffset(BODY_CENTER, 1)
    expect(o[0]).toBeCloseTo(0)
    expect(o[1]).toBeCloseTo(0)
    expect(o[2]).toBeCloseTo(MAX_EXPLODE_DISTANCE)
  })
  it('bewegt jedes Teil um dieselbe Strecke, unabhängig vom Abstand zur Mitte', () => {
    const near = explodeOffset([0.2, 1.5, 0], 1)
    const far = explodeOffset([0, 0, 1.4], 1)
    expect(Math.hypot(...near)).toBeCloseTo(MAX_EXPLODE_DISTANCE)
    expect(Math.hypot(...far)).toBeCloseTo(MAX_EXPLODE_DISTANCE)
  })
})

describe('explodeAmountFor', () => {
  it('gibt im Modus „all“ allen Strukturen den Reglerwert', () => {
    expect(explodeAmountFor('a', 0.6, 'all', null)).toBe(0.6)
    expect(explodeAmountFor('b', 0.6, 'all', 'a')).toBe(0.6)
  })
  it('bewegt im Modus „selected“ nur die ausgewählte Struktur', () => {
    expect(explodeAmountFor('a', 0.6, 'selected', 'a')).toBe(0.6)
    expect(explodeAmountFor('b', 0.6, 'selected', 'a')).toBe(0)
  })
  it('lässt im Modus „selected“ ohne Auswahl alles stehen', () => {
    expect(explodeAmountFor('a', 1, 'selected', null)).toBe(0)
  })
})

describe('planeEquation', () => {
  it('behält Punkte unterhalb der Ebene (Standard)', () => {
    const { normal, constant } = planeEquation({ axis: 'y', position: 2, flip: false })
    const side = (y: number) => normal[1] * y + constant
    expect(side(1)).toBeGreaterThan(0)
    expect(side(3)).toBeLessThan(0)
  })
  it('kehrt die Seite mit flip um', () => {
    const { normal, constant } = planeEquation({ axis: 'x', position: 0, flip: true })
    expect(normal[0] * 1 + constant).toBeGreaterThan(0)
  })
})
