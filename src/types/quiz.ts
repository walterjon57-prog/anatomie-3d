/**
 * - `locate`: Name wird angezeigt, die Struktur muss im 3D-Modell angeklickt werden.
 * - `identify`: Struktur ist markiert, der richtige Name muss ausgewählt werden.
 */
/** Schwierigkeitsstufe: 1 = Einsteiger, 2 = Fortgeschritten, 3 = Experte. */
export type Difficulty = 1 | 2 | 3

/** Welche Strukturen das Quiz abfragt: der Körper (ohne Muskeln), die oberflächlichen oder die tiefen Muskeln. */
export type QuizScope = 'body' | 'muscles' | 'muscles_deep'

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
