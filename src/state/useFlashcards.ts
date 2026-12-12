import { useCallback, useState } from 'react'
import { getQuizStructures } from '../data/quizScope'
import type { AnatomyStructure } from '../types/anatomy'
import type { Difficulty, QuizScope } from '../types/quiz'
import { createSession, currentCard, isFinished, rateCurrent, type FlashcardSession } from '../utils/flashcards'

/** Ablauf einer Karteikarten-Runde: starten, umdrehen, bewerten. Nichts davon wird gespeichert. */
export function useFlashcards() {
  const [session, setSession] = useState<FlashcardSession | null>(null)
  const [scope, setScope] = useState<QuizScope>('body')
  const [custom, setCustom] = useState<AnatomyStructure[] | null>(null)
  const [revealed, setRevealed] = useState(false)

  const start = useCallback((nextScope: QuizScope, difficulty: Difficulty) => {
    const ids = getQuizStructures(nextScope, difficulty).map((s) => s.id)
    setScope(nextScope)
    setCustom(null)
    setRevealed(false)
    setSession(createSession(ids))
  }, [])

  /** Runde nur über die übergebenen Strukturen (z. B. die eines Lernpfads). */
  const startWith = useCallback((list: AnatomyStructure[]) => {
    setScope('body')
    setCustom(list)
    setRevealed(false)
    setSession(createSession(list.map((s) => s.id)))
  }, [])

  const reveal = useCallback(() => setRevealed(true), [])

  const rate = useCallback((knew: boolean) => {
    setSession((s) => (s ? rateCurrent(s, knew) : s))
    setRevealed(false)
  }, [])

  const reset = useCallback(() => {
    setSession(null)
    setCustom(null)
    setRevealed(false)
  }, [])

  return {
    session,
    scope,
    custom,
    revealed,
    cardId: session ? currentCard(session) : null,
    finished: session !== null && isFinished(session),
    start,
    startWith,
    reveal,
    rate,
    reset,
  }
}

export type FlashcardController = ReturnType<typeof useFlashcards>
