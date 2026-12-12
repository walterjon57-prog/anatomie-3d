import { useEffect } from 'react'
import { getPathStructures, learningPaths } from '../../data/learningPaths'
import { getStructure } from '../../data/structures'
import type { AnatomyStructure } from '../../types/anatomy'
import type { PathController } from '../../state/usePath'

interface PathPanelProps {
  paths: PathController
  onQuiz: (structures: AnatomyStructure[]) => void
  onCards: (structures: AnatomyStructure[]) => void
  onExit: () => void
}

/** Lernpfade: Auswahl einer geführten Tour, danach Schritt für Schritt durch die Strukturen. */
export function PathPanel({ paths, onQuiz, onCards, onExit }: PathPanelProps) {
  const { path, step, index, completedIds, clearCompleted, start, next, prev, goTo, reset } = paths
  usePathKeyboard(paths)

  if (!path || !step) {
    return (
      <aside className="info-panel quiz-panel">
        <span className="info-panel__system">Lernmodus</span>
        <h2>Lernpfade</h2>
        <p>Geführte Touren durch zusammengehörige Strukturen: Die Kamera fährt von Schritt zu Schritt mit.</p>
        <p className="path-list__count">
          {learningPaths.filter((p) => completedIds.includes(p.id)).length} von {learningPaths.length} Pfaden abgeschlossen
        </p>
        <ul className="path-list">
          {learningPaths.map((p) => (
            <li key={p.id}>
              <button type="button" className="btn path-list__item" onClick={() => start(p.id)}>
                <strong>
                  {p.title}
                  {completedIds.includes(p.id) && <span className="path-list__done"> ✓ abgeschlossen</span>}
                </strong>
                <span>
                  {p.summary} ({p.steps.length} Schritte)
                </span>
              </button>
            </li>
          ))}
        </ul>
        {completedIds.length > 0 && (
          <button type="button" className="btn" onClick={clearCompleted}>
            Fortschritt zurücksetzen
          </button>
        )}
      </aside>
    )
  }

  const structure = getStructure(step.structureId)
  const last = index === path.steps.length - 1

  return (
    <aside className="info-panel quiz-panel" aria-live="polite">
      <div className="quiz-panel__progress">
        <span>{path.title}</span>
        <span>
          Schritt {index + 1} von {path.steps.length}
        </span>
      </div>
      <div className="path-dots" role="group" aria-label="Schritte">
        {path.steps.map((s, i) => (
          <button
            key={s.structureId}
            type="button"
            className={i === index ? 'is-active' : i < index ? 'is-done' : undefined}
            aria-label={`Schritt ${i + 1}: ${getStructure(s.structureId)?.name ?? s.structureId}`}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <h2>{structure?.name}</h2>
      <p className="info-panel__latin">{structure?.latinName}</p>
      <p>{step.text}</p>
      <div className="quiz-panel__actions">
        <button type="button" className="btn" onClick={prev} disabled={index === 0}>
          Zurück
        </button>
        {last ? (
          <button type="button" className="btn btn--primary" onClick={reset}>
            Pfad beenden
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={next}>
            Weiter
          </button>
        )}
      </div>
      <div className="quiz-panel__actions">
        {last && (
          <button type="button" className="btn" onClick={() => onQuiz(getPathStructures(path))}>
            Pfad abfragen
          </button>
        )}
        {last && (
          <button type="button" className="btn" onClick={() => onCards(getPathStructures(path))}>
            Als Karteikarten
          </button>
        )}
        <button type="button" className="btn" onClick={reset}>
          Anderer Pfad
        </button>
        <button type="button" className="btn" onClick={onExit}>
          Zum Erkunden
        </button>
      </div>
    </aside>
  )
}

/** Tastatur: Pfeil rechts/links wechselt den Schritt. */
function usePathKeyboard({ path, next, prev }: PathController) {
  useEffect(() => {
    if (!path) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [path, next, prev])
}
