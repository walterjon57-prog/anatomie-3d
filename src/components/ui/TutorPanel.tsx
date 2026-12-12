import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { TutorController } from '../../state/useTutor'
import type { AnatomyStructure } from '../../types/anatomy'

interface TutorPanelProps {
  tutor: TutorController
  /** Aktuell gewählte Struktur – dient dem Tutor als Kontext. */
  structure: AnatomyStructure | null
  signedIn: boolean
}

/** Aufklappbarer Chat mit dem KI-Tutor (unten links über der 3D-Ansicht). */
export function TutorPanel({ tutor, structure, signedIn }: TutorPanelProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  const { messages, busy } = tutor
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, busy, open])

  if (!open) {
    return (
      <button type="button" className="tutor-toggle" onClick={() => setOpen(true)}>
        KI-Tutor fragen
      </button>
    )
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text = input
    setInput('')
    void tutor.send(text, structure)
  }

  return (
    <section className="tutor-panel" aria-label="KI-Tutor">
      <header className="tutor-panel__head">
        <strong>KI-Tutor</strong>
        {messages.length > 0 && (
          <button type="button" onClick={tutor.clear}>
            Neu starten
          </button>
        )}
        <button type="button" onClick={() => setOpen(false)} aria-label="Tutor schließen">
          ×
        </button>
      </header>

      {!signedIn ? (
        <p className="tutor-panel__empty">Bitte melde dich an, um den KI-Tutor zu nutzen.</p>
      ) : (
        <>
          <div className="tutor-panel__list" ref={listRef} aria-live="polite">
            {messages.length === 0 && (
              <p className="tutor-panel__empty">
                {structure
                  ? `Stelle eine Frage zu „${structure.name}“ oder zu einem anderen Thema der Anatomie.`
                  : 'Wähle eine Struktur aus oder stelle direkt eine Frage zur Anatomie.'}
              </p>
            )}
            {messages.map((m, i) => (
              <p key={i} className={`tutor-msg tutor-msg--${m.role}`}>
                {m.content}
              </p>
            ))}
            {busy && <p className="tutor-msg tutor-msg--assistant tutor-msg--busy">Der Tutor überlegt …</p>}
            {tutor.error && <p className="tutor-panel__error">{tutor.error}</p>}
          </div>
          <form className="tutor-panel__form" onSubmit={submit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Deine Frage …"
              maxLength={1000}
              aria-label="Frage an den Tutor"
            />
            <button type="submit" disabled={busy || input.trim() === ''}>
              Senden
            </button>
          </form>
        </>
      )}
    </section>
  )
}
