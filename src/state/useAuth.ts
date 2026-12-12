import type { Session } from '@supabase/supabase-js'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'

/** Anmeldezustand über Supabase Auth (E-Mail + Passwort). */
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(supabase !== null)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  /** Gibt eine deutsche Fehlermeldung zurück oder `null` bei Erfolg. */
  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return 'Konten sind nicht eingerichtet.'
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (!error) return null
    return error.message.includes('Invalid login') ? 'E-Mail oder Passwort ist falsch.' : 'Anmeldung fehlgeschlagen.'
  }, [])

  /** `notice` gesetzt = Bestätigungs-Mail wurde verschickt. */
  const signUp = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Konten sind nicht eingerichtet.', notice: null }
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) {
      const weak = error.message.toLowerCase().includes('password')
      return { error: weak ? 'Das Passwort ist zu kurz (mindestens 6 Zeichen).' : 'Registrierung fehlgeschlagen.', notice: null }
    }
    const notice = data.session ? null : 'Bitte bestätige deine E-Mail-Adresse über den Link in der Mail.'
    return { error: null, notice }
  }, [])

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut()
  }, [])

  return {
    enabled: supabase !== null,
    loading,
    user: session?.user ?? null,
    signIn,
    signUp,
    signOut,
  }
}

export type AuthController = ReturnType<typeof useAuth>
