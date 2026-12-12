import type { AnswerRecord } from '../types/progress'
import type { QuizAnswer, QuizQuestion } from '../types/quiz'
import { supabase } from './supabase'

export interface ProgressSummary {
  total: number
  correct: number
}

/** Speichert alle Antworten eines beendeten Quiz für die angemeldete Person. */
export async function saveQuizAnswers(questions: QuizQuestion[], answers: QuizAnswer[]): Promise<void> {
  if (!supabase) return
  const rows = answers.flatMap((a) => {
    const q = questions.find((x) => x.id === a.questionId)
    return q ? [{ structure_id: q.targetId, kind: q.kind, correct: a.correct }] : []
  })
  if (rows.length === 0) return
  const { error } = await supabase.from('quiz_answers').insert(rows)
  if (error) throw error
}

/** Gesamtzahl und richtige Antworten der angemeldeten Person. */
export async function fetchProgressSummary(): Promise<ProgressSummary> {
  if (!supabase) return { total: 0, correct: 0 }
  const { data, error } = await supabase.from('quiz_answers').select('correct')
  if (error) throw error
  return { total: data.length, correct: data.filter((r) => r.correct).length }
}

/** Alle gespeicherten Antworten der angemeldeten Person (für das Lernfortschritt-Dashboard). */
export async function fetchAnswerRecords(): Promise<AnswerRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('quiz_answers')
    .select('structure_id, kind, correct, created_at')
    .order('created_at', { ascending: true })
    .limit(10000)
  if (error) throw error
  return data.map((r) => ({
    structureId: r.structure_id,
    kind: r.kind,
    correct: r.correct,
    createdAt: r.created_at,
  }))
}
