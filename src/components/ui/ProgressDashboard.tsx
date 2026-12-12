import { useEffect, useMemo, useState } from 'react'
import { quizStructures as structures } from '../../data/structures'
import { fetchAnswerRecords } from '../../services/progress'
import type { AnswerRecord, Tally } from '../../types/progress'
import { computeProgressStats } from '../../utils/progress'

interface ProgressDashboardProps {
  /** Ändert sich nach dem Speichern eines Quiz → Daten neu laden. */
  progressVersion: number
  onStartQuiz: (practiceWeak?: boolean) => void
}

const percent = (t: Tally) => (t.total === 0 ? 0 : Math.round((t.correct / t.total) * 100))

function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div className="dash__bar" role="img" aria-label={`${label}: ${value} %`}>
      <div style={{ width: `${value}%` }} />
    </div>
  )
}

const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'short' })

/** Lernfortschritt: Trefferquote, Systeme, schwächste Strukturen, Aktivität. */
export function ProgressDashboard({ progressVersion, onStartQuiz }: ProgressDashboardProps) {
  const [records, setRecords] = useState<AnswerRecord[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetchAnswerRecords()
      .then((r) => {
        if (cancelled) return
        setRecords(r)
        setError(false)
      })
      .catch(() => !cancelled && setError(true))
    return () => {
      cancelled = true
    }
  }, [progressVersion])

  const stats = useMemo(() => (records ? computeProgressStats(records, structures) : null), [records])

  if (error) return <section className="dash"><p className="auth__error">Der Lernfortschritt konnte nicht geladen werden.</p></section>
  if (!stats) return <section className="dash"><p>Lade Lernfortschritt …</p></section>

  if (stats.total === 0) {
    return (
      <section className="dash dash--empty">
        <h2>Noch kein Lernfortschritt</h2>
        <p>Beantworte ein Quiz, dann erscheinen hier deine Ergebnisse.</p>
        <button type="button" className="btn btn--primary" onClick={() => onStartQuiz()}>Quiz starten</button>
      </section>
    )
  }

  const maxDay = Math.max(1, ...stats.lastDays.map((d) => d.total))

  return (
    <section className="dash">
      <h2>Dein Lernfortschritt</h2>

      <div className="dash__tiles">
        <div className="dash__tile"><strong>{percent(stats)} %</strong><span>Trefferquote ({stats.correct} von {stats.total})</span></div>
        <div className="dash__tile"><strong>{stats.practiced} / {stats.structureCount}</strong><span>Strukturen geübt</span></div>
        <div className="dash__tile"><strong>{percent(stats.byKind.locate)} %</strong><span>„Finde die Struktur“ ({stats.byKind.locate.total})</span></div>
        <div className="dash__tile"><strong>{percent(stats.byKind.identify)} %</strong><span>„Was ist das?“ ({stats.byKind.identify.total})</span></div>
      </div>

      <div className="dash__cols">
        <div className="dash__card">
          <h3>Nach Organsystem</h3>
          <ul>
            {stats.bySystem.map((s) => (
              <li key={s.system}>
                <div className="dash__row"><span>{s.system}</span><span>{s.total === 0 ? 'noch nicht geübt' : `${percent(s)} % · ${s.practiced}/${s.structureCount} geübt`}</span></div>
                <Bar value={percent(s)} label={s.system} />
              </li>
            ))}
          </ul>
        </div>

        <div className="dash__card">
          <h3>Das solltest du wiederholen</h3>
          {stats.weakest.length === 0 ? (
            <p>Bisher keine Fehler – weiter so!</p>
          ) : (
            <ul>
              {stats.weakest.map((s) => (
                <li key={s.id}>
                  <div className="dash__row"><span>{s.name}</span><span>{s.correct} von {s.total} richtig</span></div>
                  <Bar value={percent(s)} label={s.name} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="dash__card">
          <h3>Letzte 7 Tage</h3>
          <div className="dash__days">
            {stats.lastDays.map((d) => (
              <div key={d.date} className="dash__day" title={`${d.total} Antworten, ${d.correct} richtig`}>
                <div className="dash__day-bar"><div style={{ height: `${(d.total / maxDay) * 100}%` }} /></div>
                <span>{weekday.format(new Date(`${d.date}T12:00:00`))}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quiz-panel__actions">
        {stats.weakest.length > 0 && (
          <button type="button" className="btn btn--primary" onClick={() => onStartQuiz(true)}>Schwächen üben</button>
        )}
        <button type="button" className="btn" onClick={() => onStartQuiz()}>Weiter üben</button>
      </div>
    </section>
  )
}
