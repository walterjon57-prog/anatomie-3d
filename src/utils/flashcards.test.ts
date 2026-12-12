import { describe, expect, it } from 'vitest'
import { seededRng } from '../test/fixtures'
import { createSession, currentCard, isFinished, rateCurrent, REPEAT_GAP } from './flashcards'

const ids = ['a', 'b', 'c', 'd', 'e', 'f']

describe('createSession', () => {
  it('mischt reproduzierbar und entfernt Duplikate', () => {
    const s = createSession([...ids, 'a'], seededRng(3))
    expect([...s.queue].sort()).toEqual(ids)
    expect(s.total).toBe(ids.length)
    expect(createSession(ids, seededRng(3)).queue).toEqual(createSession(ids, seededRng(3)).queue)
  })

  it('leere Runde ist sofort beendet', () => {
    const s = createSession([], seededRng(1))
    expect(isFinished(s)).toBe(true)
    expect(currentCard(s)).toBeNull()
    expect(rateCurrent(s, true)).toBe(s)
  })
})

describe('rateCurrent', () => {
  it('„gewusst“ entfernt die Karte und zählt', () => {
    const s = createSession(ids, seededRng(1))
    const first = currentCard(s)
    const next = rateCurrent(s, true)
    expect(next.queue).not.toContain(first)
    expect(next.known).toBe(1)
    expect(next.queue).toHaveLength(ids.length - 1)
  })

  it('„nochmal“ schiebt die Karte nach hinten, ohne sie zu verlieren', () => {
    const s = createSession(ids, seededRng(1))
    const first = currentCard(s)
    const next = rateCurrent(s, false)
    expect(next.queue).toHaveLength(ids.length)
    expect(next.queue.indexOf(first!)).toBe(REPEAT_GAP)
    expect(next.repeats).toBe(1)
    expect(next.known).toBe(0)
  })

  it('bei wenigen Karten kommt sie ans Ende', () => {
    const s = createSession(['a', 'b'], seededRng(1))
    const first = currentCard(s)
    expect(rateCurrent(s, false).queue.at(-1)).toBe(first)
  })

  it('endet, wenn alle gewusst wurden', () => {
    let s = createSession(ids, seededRng(5))
    s = rateCurrent(s, false)
    while (!isFinished(s)) s = rateCurrent(s, true)
    expect(s.known).toBe(ids.length)
  })
})
