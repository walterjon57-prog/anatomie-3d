/**
 * - `locate`: Name wird angezeigt, die Struktur muss im 3D-Modell angeklickt werden.
 * - `identify`: Struktur ist markiert, der richtige Name muss ausgewählt werden.
 */
export type QuestionKind = 'locate' | 'identify'

export interface QuizQuestion {
  id: string
  kind: QuestionKind
  /** ID der gesuchten Struktur. */
  targetId: string
  /** Antwortmöglichkeiten (Struktur-IDs), nur bei `identify`. */
  options: string[]
}

export interface QuizAnswer {
  questionId: string
  /** ID der angeklickten bzw. gewählten Struktur. */
  chosenId: string
  correct: boolean
}

export type QuizStatus = 'idle' | 'running' | 'finished'
