import { useCallback, useEffect, useState } from 'react'
import { usePersistedState } from './usePersistedState'
import { getPath, type LearningPath, type PathStep } from '../data/learningPaths'

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === 'string')
}

/** Ablauf eines Lernpfads: Pfad wählen, Schritt für Schritt vor- und zurückgehen. */
export function usePath() {
  const [pathId, setPathId] = useState<string | null>(null)
  const [index, setIndex] = useState(0)
  const [completedIds, setCompletedIds] = usePersistedState<string[]>('completedPaths', [], isStringArray)

  const path: LearningPath | null = pathId ? (getPath(pathId) ?? null) : null
  const step: PathStep | null = path?.steps[index] ?? null

  // Ein Pfad gilt als abgeschlossen, sobald der letzte Schritt erreicht ist.
  const reachedEnd = !!path && index === path.steps.length - 1
  useEffect(() => {
    if (path && reachedEnd && !completedIds.includes(path.id)) setCompletedIds([...completedIds, path.id])
  }, [path, reachedEnd, completedIds, setCompletedIds])

  const start = useCallback((id: string) => {
    setPathId(id)
    setIndex(0)
  }, [])
  const next = useCallback(() => setIndex((i) => (path ? Math.min(i + 1, path.steps.length - 1) : i)), [path])
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])
  const goTo = useCallback((i: number) => setIndex(path ? Math.max(0, Math.min(i, path.steps.length - 1)) : 0), [path])
  const clearCompleted = useCallback(() => setCompletedIds([]), [setCompletedIds])
  const reset = useCallback(() => {
    setPathId(null)
    setIndex(0)
  }, [])

  return { path, step, index, completedIds, clearCompleted, start, next, prev, goTo, reset }
}

export type PathController = ReturnType<typeof usePath>
