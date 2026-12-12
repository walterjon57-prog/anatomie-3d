import type { AnatomyStructure } from '../types/anatomy'
import type { AnswerRecord, ProgressStats, Tally } from '../types/progress'

const emptyTally = (): Tally => ({ total: 0, correct: 0 })

function add(tally: Tally, correct: boolean) {
  tally.total += 1
  if (correct) tally.correct += 1
}

function localDateKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

/** Wertet gespeicherte Antworten aus (reine Funktion, ohne Netzwerk). */
export function computeProgressStats(
  records: AnswerRecord[],
  structures: AnatomyStructure[],
  now: Date = new Date(),
): ProgressStats {
  const overall = emptyTally()
  const byKind = { locate: emptyTally(), identify: emptyTally() }
  const perStructure = new Map<string, Tally>()
  const perDay = new Map<string, Tally>()

  for (const r of records) {
    add(overall, r.correct)
    add(byKind[r.kind], r.correct)
    const s = perStructure.get(r.structureId) ?? emptyTally()
    add(s, r.correct)
    perStructure.set(r.structureId, s)
    const day = perDay.get(localDateKey(new Date(r.createdAt))) ?? emptyTally()
    add(day, r.correct)
    perDay.set(localDateKey(new Date(r.createdAt)), day)
  }

  const systems = new Map<string, { total: number; correct: number; structureCount: number; practiced: number }>()
  const structureStats = structures.map((st) => {
    const t = perStructure.get(st.id) ?? emptyTally()
    const sys = systems.get(st.system) ?? { total: 0, correct: 0, structureCount: 0, practiced: 0 }
    sys.total += t.total
    sys.correct += t.correct
    sys.structureCount += 1
    if (t.total > 0) sys.practiced += 1
    systems.set(st.system, sys)
    return { id: st.id, name: st.name, system: st.system, ...t }
  })

  const weakest = structureStats
    .filter((s) => s.total > 0 && s.correct < s.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total)
    .slice(0, 5)

  const lastDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (6 - i))
    const key = localDateKey(d)
    return { date: key, ...(perDay.get(key) ?? emptyTally()) }
  })

  return {
    ...overall,
    byKind,
    bySystem: [...systems].map(([system, v]) => ({ system, ...v })),
    weakest,
    practiced: structureStats.filter((s) => s.total > 0).length,
    structureCount: structures.length,
    lastDays,
  }
}

/**
 * Gewichte fürs gezielte Üben: noch nie geübte Strukturen und solche mit vielen Fehlern
 * werden wahrscheinlicher gefragt, sicher beherrschte seltener.
 */
export function computeStructureWeights(
  records: AnswerRecord[],
  structures: AnatomyStructure[],
): Map<string, number> {
  const tallies = new Map<string, Tally>()
  for (const r of records) {
    const t = tallies.get(r.structureId) ?? emptyTally()
    add(t, r.correct)
    tallies.set(r.structureId, t)
  }
  return new Map(
    structures.map((s) => {
      const t = tallies.get(s.id)
      if (!t || t.total === 0) return [s.id, 2] // neu
      const wrongRate = 1 - t.correct / t.total
      return [s.id, 0.3 + 4 * wrongRate]
    }),
  )
}
