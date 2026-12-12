import { useCallback, useState } from 'react'
import { getPath, type LearningPath, type PathStep } from '../data/learningPaths'

/** Ablauf eines Lernpfads: Pfad wählen, Schritt für Schritt vor- und zurückgehen. */
export function usePath() {
  const [pathId, setPathId] = useState<string | null>(null)
  const [index, setIndex] = useState(0)

  const path: LearningPath | null = pathId ? (getPath(pathId) ?? null) : null
  const step: PathStep | null = path?.steps[index] ?? null

  const start = useCallback((id: string) => {
    setPathId(id)
    setIndex(0)
  }, [])
  const next = useCallback(() => setIndex((i) => (path ? Math.min(i + 1, path.steps.length - 1) : i)), [path])
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])
  const goTo = useCallback((i: number) => setIndex(path ? Math.max(0, Math.min(i, path.steps.length - 1)) : 0), [path])
  const reset = useCallback(() => {
    setPathId(null)
    setIndex(0)
  }, [])

  return { path, step, index, start, next, prev, goTo, reset }
}

export type PathController = ReturnType<typeof usePath>
