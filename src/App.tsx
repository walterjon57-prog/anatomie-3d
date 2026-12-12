import { AnatomyScene } from './components/scene/AnatomyScene'
import { Header } from './components/ui/Header'
import { InfoPanel } from './components/ui/InfoPanel'
import { StructureSidebar } from './components/ui/StructureSidebar'
import { modelSource } from './data/modelSource'
import { structures } from './data/structures'
import { useAnatomyState } from './state/useAnatomyState'

export default function App() {
  const state = useAnatomyState()

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <StructureSidebar
          structures={structures}
          selectedId={state.selectedId}
          hiddenIds={state.hiddenIds}
          onFocus={state.focus}
          onToggleVisibility={state.toggleVisibility}
          onSetSystemVisibility={state.setSystemVisibility}
          onShowAll={state.showAll}
        />
        <div className="viewport">
          <AnatomyScene structures={state.visibleStructures} selectedId={state.selectedId} onSelect={state.select} />
          <InfoPanel structure={state.selected} onClose={() => state.select(null)} />
          {modelSource?.attribution && <p className="attribution">{modelSource.attribution}</p>}
        </div>
      </main>
    </div>
  )
}
