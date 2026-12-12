import { describe, expect, it } from 'vitest'
import { structures as realStructures } from '../data/structures'
import { makeStructure } from '../test/fixtures'
import { normalizeText, searchStructures } from './search'

describe('normalizeText', () => {
  it('vereinheitlicht Groß-/Kleinschreibung und Leerraum', () => {
    expect(normalizeText('  Herz  ')).toBe('herz')
  })

  it('entfernt Umlaut-Punkte und Akzente', () => {
    expect(normalizeText('Schlüsselbein')).toBe('schlusselbein')
    expect(normalizeText('Ösophagus')).toBe('osophagus')
    expect(normalizeText('Côte')).toBe('cote')
  })

  it('ersetzt ß durch ss', () => {
    expect(normalizeText('Fußwurzel')).toBe('fusswurzel')
  })
})

describe('searchStructures', () => {
  const list = [
    makeStructure('cor', { name: 'Herz', latinName: 'Cor', system: 'Herz-Kreislauf-System' }),
    makeStructure('clavicula', { name: 'Schlüsselbein', latinName: 'Clavicula' }),
    makeStructure('tarsi', { name: 'Fußwurzelknochen', latinName: 'Ossa tarsi' }),
    makeStructure('pulmo', { name: 'Lunge', latinName: 'Pulmo', system: 'Atmungssystem' }),
  ]
  const idsFor = (query: string) => searchStructures(list, query).map((s) => s.id)

  it('liefert bei leerer Suche alle Strukturen', () => {
    expect(idsFor('')).toEqual(['cor', 'clavicula', 'tarsi', 'pulmo'])
    expect(idsFor('   ')).toHaveLength(4)
  })

  it('findet über deutschen Namen, lateinischen Namen und System', () => {
    expect(idsFor('lunge')).toEqual(['pulmo'])
    expect(idsFor('CLAVICULA')).toEqual(['clavicula'])
    expect(idsFor('atmung')).toEqual(['pulmo'])
  })

  it('findet Teilwörter', () => {
    expect(idsFor('wurzel')).toEqual(['tarsi'])
  })

  it('ignoriert Umlaute und ß in Suche und Daten', () => {
    expect(idsFor('schlusselbein')).toEqual(['clavicula'])
    expect(idsFor('Schlüssel')).toEqual(['clavicula'])
    expect(idsFor('fuss')).toEqual(['tarsi'])
  })

  it('verlangt, dass alle Suchwörter vorkommen', () => {
    expect(idsFor('herz system')).toEqual(['cor'])
    expect(idsFor('herz lunge')).toEqual([])
  })

  it('liefert nichts bei unbekanntem Begriff', () => {
    expect(idsFor('xyz')).toEqual([])
  })

  it('findet in den echten Daten das Herz', () => {
    expect(searchStructures(realStructures, 'herz').map((s) => s.id)).toContain('cor')
  })
})
