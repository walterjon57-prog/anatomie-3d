import { useState } from 'react'
import { AnatomyScene } from './components/scene/AnatomyScene'
import { Header } from './components/ui/Header'
import { InfoPanel } from './components/ui/InfoPanel'
import { structures } from './data/structures'

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = structures.find((s) => s.id === selectedId) ?? null

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <div className="viewport">
          <AnatomyScene selectedId={selectedId} onSelect={setSelectedId} />
        </div>
        <InfoPanel structure={selected} onClose={() => setSelectedId(null)} />
      </main>
    </div>
  )
}
