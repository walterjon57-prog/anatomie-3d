import { useCallback, useState } from 'react'
import { askTutor } from '../services/tutor'
import type { AnatomyStructure } from '../types/anatomy'
import type { TutorMessage } from '../types/tutor'

/** Chat-Verlauf mit dem KI-Tutor. */
export function useTutor() {
  const [messages, setMessages] = useState<TutorMessage[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
