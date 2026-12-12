import { useEffect } from 'react'
import { DIFFICULTY_LABELS } from '../../data/difficulty'
import { SCOPE_LABELS, getQuizStructures } from '../../data/quizScope'
import { getStructure } from '../../data/structures'
import { usePersistedState } from '../../state/usePersistedState'
import type { QuizController } from '../../state/useQuiz'
import type { Difficulty, QuizQuestion, QuizScope } from '../../types/quiz'

interface QuizPanelProps {
  quiz: QuizController
  onExit: () => void
  /** Gewichte aus dem Lernfortschritt; `null`, wenn nicht angemeldet oder noch nicht geladen. */
  weights: ReadonlyMap<string, number> | null
  practiceWeak: boolean
  onPracticeWeakChange: (value: boolean) => void
}

/** Karte mit Quiz-Start, aktueller Frage, Rückmeldung und Auswertung. */
export function QuizPanel(props: QuizPanelProps) {
  const { quiz, weights, practiceWeak, onPracticeWeakChange } = props
  useQuizKeyboard(quiz)
  const [difficulty, setDifficulty] = usePersistedState<Difficulty>('quizDifficulty', 3, (v): v is Difficulty => v === 1 || v === 2 || v === 3)
  const [scope, setScope] = usePersistedState<QuizScope>('quizScope', 'body', (v): v is QuizScope => v === 'body' || v === 'muscles' || v === 'muscles_deep')
  const startQuiz = () => quiz.start(practiceWeak && weights ? weights : undefined, difficulty, scope)

  if (quiz.status === 'idle') {
    return (
      <aside className="info-panel quiz-panel">
        <span className="info-panel__system">Lernmodus</span>
        <h2>Quiz</h2>
        <p>Teste dein Wissen direkt am 3D-Modell. Es gibt zwei Fragetypen:</p>
        <ul>
          <li>
            <strong>Finde die Struktur:</strong> Klicke die genannte Struktur im Modell an.
          </li>
          <li>
            <strong>Was ist das?</strong> Benenne die markierte Struktur.
          </li>
        </ul>
        <fieldset className="quiz-difficulty">
          <legend>Bereich</legend>
          {(['body', 'muscles', 'muscles_deep'] as const).map((value) => (
            <label key={value}>
              <input type="radio" name="scope" checked={scope === value} onChange={() => setScope(value)} />{' '}
              <strong>{SCOPE_LABELS[value].name}</strong> – {SCOPE_LABELS[value].hint}
            </label>
          ))}
        </fieldset>
        {scope === 'body' && (
        <fieldset className="quiz-difficulty">
          <legend>Schwierigkeit</legend>
          {([1, 2, 3] as const).map((level) => (
            <label key={level}>
              <input
                type="radio"
                name="difficulty"
                checked={difficulty === level}
                onChange={() => setDifficulty(level)}
              />{' '}
              <strong>{DIFFICULTY_LABELS[level].name}</strong> – {DIFFICULTY_LABELS[level].hint} (
              {getQuizStructures('body', level).length} Strukturen)
            </label>
          ))}
        </fieldset>
        )}
        {weights && (
          <label className="quiz-panel__option">
            <input
              type="checkbox"
              checked={practiceWeak}
              onChange={(e) => onPracticeWeakChange(e.target.checked)}
            />{' '}
            Schwächen üben (schwierige und neue Strukturen häufiger)
          </label>
        )}
        <div className="quiz-panel__actions">
          <button type="button" className="btn btn--primary" onClick={startQuiz}>
            Quiz starten
          </button>
        </div>
      </aside>
    )
  }

  if (quiz.status === 'finished') return <QuizSummary {...props} startQuiz={startQuiz} />

  const { question, currentAnswer, index, questions } = quiz
  if (!question) return null
  const target = getStructure(question.targetId)

  return (
    <aside className="info-panel quiz-panel" aria-live="polite">
      <div className="quiz-panel__progress">
        <span>
          Frage {index + 1} von {questions.length}
        </span>
        <span>{quiz.score} richtig</span>
      </div>
      <div
        className="quiz-panel__bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={quiz.answers.length}
      >
        <div style={{ width: `${(quiz.answers.length / questions.length) * 100}%` }} />
      </div>

      {question.kind === 'locate' ? (
        <>
          <p className="quiz-panel__kind">Finde die Struktur</p>
          <h2>{target?.name}</h2>
          <p className="info-panel__latin">{target?.latinName}</p>
          {!currentAnswer && <p className="quiz-panel__hint">Klicke die Struktur im 3D-Modell an.</p>}
        </>
      ) : (
        <>
          <p className="quiz-panel__kind">Was ist das?</p>
          <h2>Wie heißt die markierte Struktur?</h2>
          <OptionList question={question} chosenId={currentAnswer?.chosenId ?? null} onChoose={quiz.answer} />
        </>
      )}

      {currentAnswer && (
        <div className={`quiz-feedback ${currentAnswer.correct ? 'is-correct' : 'is-wrong'}`}>
          <strong>{currentAnswer.correct ? 'Richtig!' : 'Leider falsch.'}</strong>{' '}
          {!currentAnswer.correct && question.kind === 'locate' && (
            <>
              Du hast {getStructure(currentAnswer.chosenId)?.name ?? 'etwas anderes'} angeklickt – die grün markierte
              Struktur ist {target?.name}.
            </>
          )}
          {!currentAnswer.correct && question.kind === 'identify' && (
            <>
              Richtig wäre: {target?.name} (grün). Rot siehst du, wo{' '}
              {getStructure(currentAnswer.chosenId)?.name ?? 'deine Antwort'} tatsächlich liegt.
            </>
          )}
          <div className="quiz-panel__actions">
            <button type="button" className="btn btn--primary" onClick={quiz.next} autoFocus>
              {index + 1 < questions.length ? 'Weiter' : 'Auswertung'}
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}

function OptionList({
  question,
  chosenId,
  onChoose,
}: {
  question: QuizQuestion
  chosenId: string | null
  onChoose: (id: string) => void
}) {
  const answered = chosenId !== null
  return (
    <ol className="quiz-options">
      {question.options.map((id, i) => {
        const state = !answered
          ? ''
          : id === question.targetId
            ? 'is-correct'
            : id === chosenId
              ? 'is-wrong'
              : 'is-muted'
        return (
          <li key={id}>
            <button type="button" className={state} disabled={answered} onClick={() => onChoose(id)}>
              <kbd>{i + 1}</kbd>
              {getStructure(id)?.name}
            </button>
          </li>
        )
      })}
    </ol>
  )
}

function QuizSummary({ quiz, onExit, startQuiz }: QuizPanelProps & { startQuiz: () => void }) {
  const total = quiz.questions.length
  const percent = total > 0 ? Math.round((quiz.score / total) * 100) : 0
  const verdict = percent >= 90 ? 'Ausgezeichnet!' : percent >= 70 ? 'Gut gemacht!' : 'Weiter üben!'

  const missed = quiz.questions.filter((q) => !quiz.answers.find((a) => a.questionId === q.id)?.correct)
  const missedNames = [...new Set(missed.map((q) => getStructure(q.targetId)?.name).filter(Boolean))]

  return (
    <aside className="info-panel quiz-panel" aria-live="polite">
      <span className="info-panel__system">Auswertung</span>
      <h2>{verdict}</h2>
      <p className="quiz-summary__score">
        <strong>
          {quiz.score} von {total}
        </strong>{' '}
        richtig ({percent} %)
      </p>
      {missedNames.length > 0 ? (
        <>
          <h3>Nochmal anschauen</h3>
          <ul>
            {missedNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>Alle Fragen richtig beantwortet.</p>
      )}
      <div className="quiz-panel__actions">
        <button type="button" className="btn btn--primary" onClick={startQuiz}>
          Neues Quiz
        </button>
        <button type="button" className="btn" onClick={onExit}>
          Zurück zum Erkunden
        </button>
      </div>
    </aside>
  )
}

/** Tastatur: 1–4 wählt eine Antwort, Enter geht zur nächsten Frage. */
function useQuizKeyboard(quiz: QuizController) {
  const { question, currentAnswer, answer, next } = quiz
  useEffect(() => {
    if (!question) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (currentAnswer && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
        next()
        return
      }
      const option = question.options[Number(e.key) - 1]
      if (!currentAnswer && question.kind === 'identify' && option) answer(option)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [question, currentAnswer, answer, next])
}
