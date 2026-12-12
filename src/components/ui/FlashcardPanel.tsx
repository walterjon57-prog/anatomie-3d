import { useEffect } from 'react'
import { DIFFICULTY_LABELS } from '../../data/difficulty'
import { SCOPE_LABELS, getQuizStructures } from '../../data/quizScope'
import { getStructure } from '../../data/structures'
import type { FlashcardController } from '../../state/useFlashcards'
import { usePersistedState } from '../../state/usePersistedState'
import type { Difficulty, QuizScope } from '../../types/quiz'

interface FlashcardPanelProps {
  cards: FlashcardController
  onExit: () => void
}

/** Karteikarten: Struktur ist im 3D-Modell markiert, Karte umdrehen zeigt Name und Lerninhalt. */
export function FlashcardPanel({ cards, onExit }: FlashcardPanelProps) {
  const { session, cardId, revealed, finished, reveal, rate, reset, start } = cards
  const [difficulty, setDifficulty] = usePersistedState<Difficulty>('quizDifficulty', 3, (v): v is Difficulty => v === 1 || v === 2 || v === 3)
  const [scope, setScope] = usePersistedState<QuizScope>('quizScope', 'body', (v): v is QuizScope => v === 'body' || v === 'muscles' || v === 'muscles_deep')
  useFlashcardKeyboard(cards)

  if (!session) {
    return (
      <aside className="info-panel quiz-panel">
        <span className="info-panel__system">Lernmodus</span>
        <h2>Karteikarten</h2>
        <p>
          Die Struktur ist im Modell markiert. Überlege dir den Namen, dreh die Karte um und sage ehrlich, ob du
          ihn gewusst hast. Nicht gewusste Karten kommen in derselben Runde wieder.
        </p>
        <fieldset className="quiz-difficulty">
          <legend>Bereich</legend>
          {(['body', 'muscles', 'muscles_deep'] as const).map((value) => (
            <label key={value}>
              <input type="radio" name="card-scope" checked={scope === value} onChange={() => setScope(value)} />{' '}
              <strong>{SCOPE_LABELS[value].name}</strong> – {SCOPE_LABELS[value].hint}
            </label>
          ))}
        </fieldset>
        {scope === 'body' && (
          <fieldset className="quiz-difficulty">
            <legend>Schwierigkeit</legend>
            {([1, 2, 3] as const).map((level) => (
              <label key={level}>
                <input type="radio" name="card-difficulty" checked={difficulty === level} onChange={() => setDifficulty(level)} />{' '}
                <strong>{DIFFICULTY_LABELS[level].name}</strong> – {DIFFICULTY_LABELS[level].hint} (
                {getQuizStructures('body', level).length} Karten)
              </label>
            ))}
          </fieldset>
        )}
        <div className="quiz-panel__actions">
          <button type="button" className="btn btn--primary" onClick={() => start(scope, difficulty)}>
            Runde starten
          </button>
        </div>
      </aside>
    )
  }

  if (finished) {
    return (
      <aside className="info-panel quiz-panel">
        <span className="info-panel__system">Lernmodus</span>
        <h2>Runde geschafft</h2>
        <p>
          {session.total} Karten gelernt, dabei {session.repeats}× „Nochmal“.
        </p>
        <div className="quiz-panel__actions">
          <button type="button" className="btn btn--primary" onClick={() => start(cards.scope, difficulty)}>
            Neue Runde
          </button>
          <button type="button" className="btn" onClick={reset}>
            Einstellungen
          </button>
          <button type="button" className="btn" onClick={onExit}>
            Zum Erkunden
          </button>
        </div>
      </aside>
    )
  }

  const structure = cardId ? getStructure(cardId) : undefined
  if (!structure) return null
  const done = session.total - session.queue.length

  return (
    <aside className="info-panel quiz-panel" aria-live="polite">
      <div className="quiz-panel__progress">
        <span>{session.queue.length} offen</span>
        <span>{session.known} gewusst</span>
      </div>
      <div className="quiz-panel__bar" role="progressbar" aria-valuemin={0} aria-valuemax={session.total} aria-valuenow={done}>
        <div style={{ width: `${(done / session.total) * 100}%` }} />
      </div>
      {!revealed ? (
        <>
          <p className="quiz-panel__kind">Wie heißt die markierte Struktur?</p>
          <div className="quiz-panel__actions">
            <button type="button" className="btn btn--primary" onClick={reveal}>
              Umdrehen (Leertaste)
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="info-panel__system">{structure.system}</span>
          <h2>{structure.name}</h2>
          <p className="info-panel__latin">{structure.latinName}</p>
          {/* Bewertung oben, damit sie auf kleinen Bildschirmen nicht unter dem langen Text verschwindet. */}
          <div className="quiz-panel__actions">
            <button type="button" className="btn" onClick={() => rate(false)}>
              Nochmal (1)
            </button>
            <button type="button" className="btn btn--primary" onClick={() => rate(true)}>
              Gewusst (2)
            </button>
          </div>
          <p>{structure.description}</p>
          {structure.facts.length > 0 && (
            <ul>
              {structure.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </aside>
  )
}

/** Tastatur: Leertaste/Enter dreht um, 1 = Nochmal, 2 = Gewusst. */
function useFlashcardKeyboard({ session, cardId, revealed, reveal, rate }: FlashcardController) {
  useEffect(() => {
    if (!session || !cardId) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        reveal()
      } else if (revealed && (e.key === '1' || e.key === '2')) rate(e.key === '2')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [session, cardId, revealed, reveal, rate])
}
