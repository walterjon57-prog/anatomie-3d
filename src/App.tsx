import { useEffect, useMemo, useState } from 'react'
import { usePersistedState } from './state/usePersistedState'
import { AnatomyScene } from './components/scene/AnatomyScene'
import { AuthMenu } from './components/ui/AuthMenu'
import { Header, type AppMode } from './components/ui/Header'
import { Collapsible } from './components/ui/Collapsible'
import { InfoPanel } from './components/ui/InfoPanel'
import { LoadingOverlay } from './components/ui/LoadingOverlay'
import { ProgressDashboard } from './components/ui/ProgressDashboard'
import { FlashcardPanel } from './components/ui/FlashcardPanel'
import { PathPanel } from './components/ui/PathPanel'
import { QuizPanel } from './components/ui/QuizPanel'
import { StructureSidebar } from './components/ui/StructureSidebar'
import { TutorPanel } from './components/ui/TutorPanel'
import { modelSource } from './data/modelSource'
import { getPathStructures } from './data/learningPaths'
import { getMuscleAttachments } from './data/muscleAttachments'
import { getQuizStructures } from './data/quizScope'
import { structures } from './data/structures'
import { fetchAnswerRecords, saveQuizAnswers } from './services/progress'
import { useAnatomyState } from './state/useAnatomyState'
import { useAuth } from './state/useAuth'
import { useFlashcards } from './state/useFlashcards'
import { usePath } from './state/usePath'
import { useQuiz } from './state/useQuiz'
import { useTutor } from './state/useTutor'
import type { AnatomyStructure, PartHighlight } from './types/anatomy'
import { computeDueWeights, computeReviewSchedule } from './utils/learning'
import { CLIP_RANGE, type ClipAxis, type ExplodeScope } from './utils/sectionView'
import { SectionControls } from './components/ui/SectionControls'
import { computeStructureWeights } from './utils/progress'
import { attachedBoneIds, zonesByBone, type AttachmentZone } from './utils/attachments'
import { getQuizHighlights } from './utils/quiz'

/** Was die 3D-Szene zeigt: sichtbare Strukturen, Hervorhebungen und optional Ursprungs-/Ansatzzonen. */
interface SceneData {
  structures: AnatomyStructure[]
  highlights: ReadonlyMap<string, PartHighlight>
  dimOthers: boolean
  attachmentZones?: ReadonlyMap<string, AttachmentZone[]>
}

export default function App() {
  const [requestedMode, setMode] = useState<AppMode>('explore')
  const explore = useAnatomyState()
  const quiz = useQuiz()
  const cards = useFlashcards()
  const paths = usePath()
  const auth = useAuth()
  const tutor = useTutor()
  const [progressVersion, setProgressVersion] = useState(0)
  const [showAttachments, setShowAttachments] = usePersistedState('showAttachments', true, (v): v is boolean => typeof v === 'boolean')
  const [showLabels, setShowLabels] = usePersistedState('showLabels', false, (v): v is boolean => typeof v === 'boolean')
  const [opacity, setOpacity] = usePersistedState('opacity', 1, (v): v is number => typeof v === 'number' && v >= 0.1 && v <= 1)
  const [explode, setExplode] = useState(0)
  const [explodeScope, setExplodeScope] = useState<ExplodeScope>('all')
  // Zählt hoch, damit die Kamera beim Einzeln-Betrachten erneut auf die Auswahl fährt.
  const [refocusKey, setRefocusKey] = useState(0)
  const [clipAxis, setClipAxis] = useState<ClipAxis | 'off'>('off')
  const [clipPos, setClipPos] = useState(1.5)
  const [clipFlip, setClipFlip] = useState(false)
  // Mobil: Seitenleiste als ausklappbare Schublade (auf großen Bildschirmen ohne Wirkung).
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // Werkzeuge (Deckkraft, Auseinanderziehen, Schnitt …) sind standardmäßig eingeklappt.
  const [toolsOpen, setToolsOpen] = useState(false)
  // Nach Abmeldung nicht im Fortschritt-Reiter hängen bleiben.
  const mode: AppMode = requestedMode === 'progress' && auth.user === null ? 'explore' : requestedMode

  // Beendetes Quiz einmalig im Lernfortschritt speichern (nur angemeldet).
  const { status, questions, answers } = quiz
  const signedIn = auth.user !== null
  useEffect(() => {
    if (status !== 'finished' || !signedIn) return
    saveQuizAnswers(questions, answers)
      .then(() => setProgressVersion((v) => v + 1))
      .catch((err) => console.warn('Quiz-Ergebnis konnte nicht gespeichert werden:', err))
  }, [status, signedIn, questions, answers])

  // Gewichte fürs gezielte Üben: beim Betreten des Quiz bzw. nach jedem gespeicherten Quiz neu laden.
  const [weights, setWeights] = useState<ReadonlyMap<string, number> | null>(null)
  const [dueWeights, setDueWeights] = useState<ReadonlyMap<string, number> | null>(null)
  const [practiceWeak, setPracticeWeak] = useState(false)
  const [practiceDue, setPracticeDue] = useState(false)
  useEffect(() => {
    if (mode !== 'quiz' || !signedIn) return
    let cancelled = false
    fetchAnswerRecords()
      .then((records) => {
        if (cancelled) return
        setWeights(computeStructureWeights(records, structures))
        setDueWeights(computeDueWeights(computeReviewSchedule(records, structures), structures))
      })
      .catch(() => !cancelled && setWeights(null))
    return () => {
      cancelled = true
    }
  }, [mode, signedIn, progressVersion])
  const quizWeights = signedIn ? (practiceDue ? (dueWeights ?? weights) : weights) : null

  // Esc beendet das Einzeln-Betrachten und stellt die vorherige Sichtbarkeit wieder her.
  // Bei der Auto-Einzelansicht beendet Esc die Auswahl, dadurch sind wieder alle Strukturen sichtbar.
  const { isolatedId, exitIsolation, autoIsolating, select } = explore
  const singleView = isolatedId !== null || autoIsolating
  useEffect(() => {
    if (mode !== 'explore' || !singleView) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      exitIsolation()
      if (autoIsolating) select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, singleView, autoIsolating, exitIsolation, select])

  // Bei Auswahl mit Auto-Einzelansicht bewegt der Regler nur die ausgewählte Struktur.
  const toolsActive = explode > 0 || clipAxis !== 'off' || opacity < 1
  const effectiveScope: ExplodeScope = autoIsolating ? 'selected' : explodeScope

  const toggleIsolation = () => {
    if (explore.isolatedId) explore.exitIsolation()
    else if (explore.autoIsolating) explore.select(null)
    else if (explore.selectedId) {
      explore.isolate(explore.selectedId)
      setRefocusKey((k) => k + 1)
    }
  }

  const changeMode = (next: AppMode, weak = false, due = false) => {
    quiz.reset()
    cards.reset()
    paths.reset()
    explore.exitIsolation()
    explore.select(null)
    setPracticeWeak(weak || due)
    setPracticeDue(due)
    setSidebarOpen(false)
    setMode(next)
  }

  /** Nach einem Lernpfad: Quiz nur über dessen Strukturen. */
  const quizPath = (list: AnatomyStructure[]) => {
    changeMode('quiz')
    quiz.startWith(list)
  }

  /** Nach einem Lernpfad: Karteikarten nur über dessen Strukturen. */
  const cardsPath = (list: AnatomyStructure[]) => {
    changeMode('cards')
    cards.startWith(list)
  }

  const selectedAttachments = useMemo(
    () => (explore.selectedId ? getMuscleAttachments(explore.selectedId) : null),
    [explore.selectedId],
  )
  const attachmentsShown = mode === 'explore' && showAttachments && selectedAttachments !== null

  const scene = useMemo<SceneData>(() => {
    if (mode === 'quiz') {
      // Im Quiz sind immer alle Strukturen sichtbar.
      return { structures: quiz.custom ?? getQuizStructures(quiz.scope), ...getQuizHighlights(quiz.question, quiz.currentAnswer) }
    }
    const highlights = new Map<string, PartHighlight>()
    if (mode === 'paths') {
      // Lernpfad: nur die Strukturen des Pfads, der aktuelle Schritt hervorgehoben.
      const id = paths.step?.structureId ?? null
      if (id) highlights.set(id, 'selected')
      return { structures: paths.path ? getPathStructures(paths.path) : [], highlights, dimOthers: id !== null }
    }
    if (mode === 'cards') {
      // Karteikarten: nur der Bereich ist sichtbar, die aktuelle Karte hervorgehoben.
      if (cards.cardId) highlights.set(cards.cardId, 'selected')
      return { structures: cards.custom ?? getQuizStructures(cards.scope), highlights, dimOthers: cards.cardId !== null }
    }
    if (attachmentsShown && selectedAttachments && explore.selectedId) {
      // Muskel mit Ursprung/Ansatz: beteiligte Knochen immer zeigen (auch bei Auto-Einzelansicht),
      // der Muskel selbst wird halbtransparent, damit die Zonen darunter sichtbar bleiben.
      highlights.set(explore.selectedId, 'selected-ghost')
      const boneIds = attachedBoneIds(selectedAttachments)
      const shown = new Set(explore.visibleStructures.map((s) => s.id))
      const extra = boneIds.filter((id) => !shown.has(id)).flatMap((id) => structures.find((s) => s.id === id) ?? [])
      for (const id of boneIds) highlights.set(id, 'attachment')
      return {
        structures: [...explore.visibleStructures, ...extra],
        highlights,
        dimOthers: true,
        attachmentZones: zonesByBone(selectedAttachments),
      }
    }
    if (explore.selectedId) highlights.set(explore.selectedId, 'selected')
    return { structures: explore.visibleStructures, highlights, dimOthers: explore.selectedId !== null }
  }, [attachmentsShown, selectedAttachments, mode, paths.path, paths.step, cards.scope, cards.custom, cards.cardId, quiz.scope, quiz.custom, quiz.question, quiz.currentAnswer, explore.selectedId, explore.visibleStructures])

  const handleSelect = (id: string) => {
    if (mode === 'explore') explore.select(id)
    else if (quiz.question?.kind === 'locate' && !quiz.currentAnswer) quiz.answer(id)
  }

  return (
    <div className="app">
      <Header
        mode={mode}
        onModeChange={(m) => changeMode(m)}
        showProgress={signedIn}
        trailing={<AuthMenu auth={auth} progressVersion={progressVersion} />}
      />
      <main className="app-main">
        {mode === 'explore' && (
          <StructureSidebar
            structures={structures}
            selectedId={explore.selectedId}
            hiddenIds={explore.hiddenIds}
            open={sidebarOpen}
            onFocus={(id) => {
              explore.focus(id)
              setSidebarOpen(false)
            }}
            onToggleVisibility={explore.toggleVisibility}
            onSetSystemVisibility={explore.setSystemVisibility}
            onShowOnlySystem={explore.showOnlySystem}
            onSetLayerVisibility={explore.setLayerVisibility}
            onShowOnlyLayer={explore.showOnlyLayer}
            onShowAll={explore.showAll}
          />
        )}
        {mode === 'explore' && sidebarOpen && (
          <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
        )}
        {mode === 'progress' ? (
          <ProgressDashboard progressVersion={progressVersion} onStartQuiz={(weak, due) => changeMode('quiz', weak, due)} />
        ) : (
        <div className="viewport">
          <AnatomyScene
            structures={scene.structures}
            highlights={scene.highlights}
            dimOthers={scene.dimOthers}
            onSelect={handleSelect}
            focusId={mode === 'explore' ? explore.selectedId : mode === 'cards' ? cards.cardId : mode === 'paths' ? (paths.step?.structureId ?? null) : null}
            attachmentZones={scene.attachmentZones}
            onBackgroundClick={mode === 'explore' ? () => explore.select(null) : undefined}
            showLabels={mode === 'explore' && showLabels}
            opacity={mode === 'explore' ? opacity : 1}
            explode={mode === 'explore' ? explode : 0}
            explodeScope={effectiveScope}
            selectedId={explore.selectedId}
            refocusKey={refocusKey}
            section={mode === 'explore' && clipAxis !== 'off' ? { axis: clipAxis, position: clipPos, flip: clipFlip } : null}
          />
          {mode === 'explore' && (
            <div className={`viewport-tools${auth.enabled ? ' viewport-tools--tutor' : ''}`}>
              <div className="viewport-tools__bar">
                <button
                  type="button"
                  className="sidebar-toggle"
                  aria-expanded={sidebarOpen}
                  onClick={() => setSidebarOpen((v) => !v)}
                >
                  ☰ Strukturen
                </button>
                <button
                  type="button"
                  className={`labels-toggle${showLabels ? ' labels-toggle--on' : ''}`}
                  aria-pressed={showLabels}
                  onClick={() => setShowLabels(!showLabels)}
                >
                  Beschriftungen {showLabels ? 'aus' : 'an'}
                </button>
                <button
                  type="button"
                  className={`tools-toggle${toolsOpen ? ' tools-toggle--open' : ''}${toolsActive ? ' tools-toggle--active' : ''}`}
                  aria-expanded={toolsOpen}
                  aria-controls="tools-panel"
                  onClick={() => setToolsOpen((v) => !v)}
                >
                  Werkzeuge
                  <span className="tools-toggle__chevron" aria-hidden="true" />
                </button>
              </div>
              <Collapsible open={toolsOpen} id="tools-panel" className="viewport-tools__panel">
                <div className="viewport-tools__stack">
                  <label className="opacity-control">
                    Deckkraft
                    <input
                      type="range"
                      min={0.1}
                      max={1}
                      step={0.05}
                      value={opacity}
                      onChange={(e) => setOpacity(Number(e.target.value))}
                    />
                    <span>{Math.round(opacity * 100)} %</span>
                  </label>
                  <SectionControls
                    explode={explode}
                    onExplodeChange={setExplode}
                    explodeScope={effectiveScope}
                    onExplodeScopeChange={setExplodeScope}
                    scopeLocked={autoIsolating}
                    autoIsolate={explore.autoIsolate}
                    onAutoIsolateChange={explore.setAutoIsolate}
                    hasSelection={explore.selectedId !== null}
                    isolated={singleView}
                    onToggleIsolation={toggleIsolation}
                    axis={clipAxis}
                    onAxisChange={(a) => {
                      setClipAxis(a)
                      if (a !== 'off') setClipPos((CLIP_RANGE[a].min + CLIP_RANGE[a].max) / 2)
                    }}
                    position={clipPos}
                    onPositionChange={setClipPos}
                    flip={clipFlip}
                    onFlipChange={setClipFlip}
                  />
                </div>
              </Collapsible>
            </div>
          )}
          {mode === 'explore' ? (
            <InfoPanel
              structure={explore.selected}
              onClose={() => explore.select(null)}
              isolated={singleView}
              onToggleIsolation={toggleIsolation}
              attachments={selectedAttachments}
              showAttachments={showAttachments}
              onShowAttachmentsChange={setShowAttachments}
            />
          ) : mode === 'paths' ? (
            <PathPanel paths={paths} onQuiz={quizPath} onCards={cardsPath} onExit={() => changeMode('explore')} />
          ) : mode === 'cards' ? (
            <FlashcardPanel cards={cards} onExit={() => changeMode('explore')} />
          ) : (
            <QuizPanel
              quiz={quiz}
              onExit={() => changeMode('explore')}
              weights={quizWeights}
              practiceWeak={practiceWeak}
              onPracticeWeakChange={(v) => {
                setPracticeWeak(v)
                if (!v) setPracticeDue(false)
              }}
            />
          )}
          {mode === 'explore' && auth.enabled && (
            <TutorPanel tutor={tutor} structure={explore.selected}
              signedIn={signedIn}
              onSelectStructure={explore.select}
            />
          )}
          <LoadingOverlay />
          {modelSource?.attribution && <p className="attribution">{modelSource.attribution}</p>}
        </div>
        )}
      </main>
    </div>
  )
}
