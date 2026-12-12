import { useEffect, useState, type FormEvent } from 'react'
import { fetchProgressSummary, type ProgressSummary } from '../../services/progress'
import type { AuthController } from '../../state/useAuth'

interface AuthMenuProps {
  auth: AuthController
  /** Ändert sich nach dem Speichern eines Quiz, damit die Statistik neu geladen wird. */
  progressVersion: number
}

/** Anmelden / Registrieren bzw. Konto-Anzeige mit Lernstand in der Kopfzeile. */
export function AuthMenu({ auth, progressVersion }: AuthMenuProps) {
  const [open, setOpen] = useState(false)
  const [register, setRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null)
  const [busy, setBusy] = useState(false)
  const [summary, setSummary] = useState<ProgressSummary | null>(null)

  const userId = auth.user?.id
  useEffect(() => {
    if (!userId) return
    let cancelled = false
    fetchProgressSummary()
      .then((s) => !cancelled && setSummary(s))
      .catch(() => !cancelled && setSummary(null))
    return () => {
      cancelled = true
    }
  }, [userId, progressVersion])

  if (!auth.enabled) return null
  if (auth.loading) return <div className="auth" />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    if (register) {
      const { error, notice } = await auth.signUp(email, password)
      if (error) setMessage({ text: error, error: true })
      else if (notice) setMessage({ text: notice, error: false })
      else setOpen(false)
    } else {
      const error = await auth.signIn(email, password)
      if (error) setMessage({ text: error, error: true })
      else setOpen(false)
    }
    setBusy(false)
    setPassword('')
  }

  if (auth.user) {
    return (
      <div className="auth">
        <span className="auth__user">
          {auth.user.email}
          {summary && summary.total > 0 && ` · ${summary.correct} von ${summary.total} richtig`}
        </span>
        <button type="button" className="btn" onClick={auth.signOut}>
          Abmelden
        </button>
      </div>
    )
  }

  return (
    <div className="auth">
      <button type="button" className="btn" onClick={() => setOpen((o) => !o)}>
        Anmelden
      </button>
      {open && (
        <form className="auth__form" onSubmit={submit}>
          <h2>{register ? 'Konto erstellen' : 'Anmelden'}</h2>
          <label>
            E-Mail
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Passwort
            <input
              type="password"
              required
              minLength={6}
              autoComplete={register ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {message && <p className={message.error ? 'auth__error' : 'auth__notice'}>{message.text}</p>}
          <button type="submit" className="btn btn--primary" disabled={busy}>
            {register ? 'Registrieren' : 'Anmelden'}
          </button>
          <button
            type="button"
            className="auth__switch"
            onClick={() => {
              setRegister((r) => !r)
              setMessage(null)
            }}
          >
            {register ? 'Schon ein Konto? Anmelden' : 'Noch kein Konto? Registrieren'}
          </button>
        </form>
      )}
    </div>
  )
}
