import { useCallback, useReducer } from 'react'
import type { AnatomyStructure } from '../types/anatomy'
import { getQuizStructures } from '../data/quizScope'
import type { Difficulty, QuizAnswer, QuizQuestion, QuizScope, QuizStatus } from '../types/quiz'
import { createQuiz } from '../utils/quiz'

interface QuizState {
  status: QuizStatus
  scope: QuizScope
  /** Eigene Strukturauswahl (z. B. aus einem Lernpfad); sonst gilt der Bereich. */
  custom: AnatomyStructure[] | null
  questions: QuizQuestion[]
  /** Index der aktuellen Frage. */
  index: number
  answers: QuizAnswer[]
}

type QuizAction =
  | { type: 'start'; questions: QuizQuestion[]; scope: QuizScope; custom?: AnatomyStructure[] }
  | { type: 'answer'; chosenId: string }
  | { type: 'next' }
  | { type: 'reset' }

const initialState: QuizState = { status: 'idle', scope: 'body', custom: null, questions: [], index: 0, answers: [] }

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return { status: 'running', scope: action.scope, custom: action.custom ?? null, questions: action.questions, index: 0, answers: [] }

    case 'answer': {
      const question = state.questions[state.index]
      // Nur einmal pro Frage antworten.
      if (state.status !== 'running' || !question || state.answers.length > state.index) return state
      const answer: QuizAnswer = {
        questionId: question.id,
        chosenId: action.chosenId,
        correct: action.chosenId === question.targetId,
      }
      return { ...state, answers: [...state.answers, answer] }
    }

    case 'next': {
      if (state.status !== 'running' || state.answers.length <= state.index) return state
      const isLast = state.index + 1 >= state.questions.length
      return isLast ? { ...state, status: 'finished' } : { ...state, index: state.index + 1 }
    }

    case 'reset':
      return initialState
  }
}

/** Ablauf eines Quiz: starten, beantworten, weiter, auswerten. */
export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState)

  const start = useCallback(
    (weights?: ReadonlyMap<string, number>, difficulty: Difficulty = 3, scope: QuizScope = 'body') =>
      dispatch({ type: 'start', scope, questions: createQuiz(getQuizStructures(scope, difficulty), { weights }) }),
    [],
  )
  /** Quiz nur über die übergebenen Strukturen (z. B. die eines Lernpfads). */
  const startWith = useCallback(
    (list: AnatomyStructure[]) => dispatch({ type: 'start', scope: 'body', custom: list, questions: createQuiz(list) }),
    [],
  )
  const answer = useCallback((chosenId: string) => dispatch({ type: 'answer', chosenId }), [])
  const next = useCallback(() => dispatch({ type: 'next' }), [])
  const reset = useCallback(() => dispatch({ type: 'reset' }), [])

  const question = state.status === 'running' ? state.questions[state.index] : null
  const currentAnswer = question ? (state.answers[state.index] ?? null) : null
  const score = state.answers.filter((a) => a.correct).length

  return {
    status: state.status,
    scope: state.scope,
    custom: state.custom,
    questions: state.questions,
    answers: state.answers,
    index: state.index,
    question,
    currentAnswer,
    score,
    start,
    startWith,
    answer,
    next,
    reset,
  }
}

export type QuizController = ReturnType<typeof useQuiz>
