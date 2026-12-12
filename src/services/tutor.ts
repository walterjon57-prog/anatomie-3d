import type { AnatomyStructure } from '../types/anatomy'
import type { TutorMessage } from '../types/tutor'
import { supabase } from './supabase'

/** Fragt den KI-Tutor (Supabase Edge Function `tutor`). Wirft Error mit deutscher Meldung. */
export async function askTutor(messages: TutorMessage[], structure: AnatomyStructure | null): Promise<string> {
  if (!supabase) throw new Error('Der KI-Tutor benötigt ein eingerichtetes Konto-System.')

  const { data, error } = await supabase.functions.invoke<{ reply?: string; error?: string }>('tutor', {
    body: {
      messages,
      structure: structure && {
        name: structure.name,
        latinName: structure.latinName,
        system: structure.system,
        description: structure.description,
        facts: structure.facts,
      },
    },
  })

  if (error || !data?.reply) {
    // Bei Fehlerstatus liefert die Function eine deutsche Meldung im Response-Body.
    let message = 'Der KI-Tutor ist gerade nicht erreichbar.'
    const response = (error as { context?: Response } | null)?.context
    if (response && typeof response.json === 'function') {
      const body = await response.json().catch(() => null)
      if (body?.error) message = body.error
    }
    throw new Error(message)
  }
  return data.reply
}
