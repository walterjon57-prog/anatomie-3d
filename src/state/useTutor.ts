import { useCallback, useEffect, useState } from 'react'
import { askTutor } from '../services/tutor'
import type { AnatomyStructure } from '../types/anatomy'
import type { TutorMessage } from '../types/tutor'

const STORAGE_KEY = 'anatomie3d.tutor.messages'

/** Verlauf aus der Sitzung laden – er überlebt ein Neuladen, endet aber mit dem Tab. */
function loadMessages(): TutorMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (m): m is TutorMessage =>
        typeof m === 'object' &&
        m !== null &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string',
    )
  } catch {
    return []
  }
}

/** Chat-Verlauf mit dem KI-Tutor. */
export function useTutor() {
  const [messages, setMessages] = useState<TutorMessage[]>(loadMessages)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      if (messages.length === 0) sessionStorage.removeItem(STORAGE_KEY)
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Speicher nicht verfügbar (z. B. privater Modus) – Verlauf bleibt nur im Arbeitsspeicher.
    }
  }, [messages])

  const send = useCallback(
    async (text: string, structure: AnatomyStructure | null) => {
      const question = text.trim()
      if (!question || busy) return
      const next: TutorMessage[] = [...messages, { role: 'user', content: question }]
      setMessages(next)
      setBusy(true)
      setError(null)
      try {
        const reply = await askTutor(next, structure)
        setMessages([...next, { role: 'assistant', content: reply }])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Der KI-Tutor ist gerade nicht erreichbar.')
      } finally {
        setBusy(false)
      }
    },
    [messages, busy],
  )

  const clear = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, busy, error, send, clear }
}

export type TutorController = ReturnType<typeof useTutor>
