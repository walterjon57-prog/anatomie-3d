import { Suspense, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import type { Object3D } from 'three'
import { modelSource } from '../../data/modelSource'
import type { AnatomyStructure, PartHighlight } from '../../types/anatomy'
import type { AttachmentZone } from '../../utils/attachments'
import { explodeAmountFor, type ExplodeScope } from '../../utils/sectionView'
import { AnatomyPart } from './AnatomyPart'
import { ModelErrorBoundary } from './ModelErrorBoundary'

interface AnatomyModelProps {
  structures: AnatomyStructure[]
  /** Hervorgehobene Strukturen (ID → Art der Hervorhebung). */
  highlights: ReadonlyMap<string, PartHighlight>
  /** true → alle nicht hervorgehobenen Strukturen werden abgeblendet. */
  dimOthers: boolean
  /** Grunddeckkraft (0–1) der nicht hervorgehobenen Strukturen. */
  opacity?: number
  /** Explosionsansicht (0–1). */
  explode?: number
  /** Explosion für alle Strukturen oder nur für die ausgewählte. */
  explodeScope?: ExplodeScope
  /** Ausgewählte Struktur (relevant für `explodeScope = 'selected'`). */
  selectedId?: string | null
  /** Ursprungs-/Ansatzzonen je Knochen-ID. */
  attachmentZones?: ReadonlyMap<string, AttachmentZone[]>
  onSelect: (id: string) => void
}

type NodeMap = ReadonlyMap<string, Object3D>

/**
 * Lädt das konfigurierte GLB-Modell und ordnet seine Knoten den Strukturen zu.
 * Ohne Modell, bei Ladefehlern oder fehlenden Knoten werden Platzhalter gezeigt.
 */
export function AnatomyModel(props: AnatomyModelProps) {
  const placeholders = <Parts {...props} nodes={new Map()} />
  if (!modelSource) return placeholders

  return (
    <ModelErrorBoundary fallback={placeholders}>
      {/* Ladeanzeige: LoadingOverlay (außerhalb des Canvas) */}
      <Suspense fallback={null}>
        <GltfParts {...props} url={modelSource.url} />
      </Suspense>
    </ModelErrorBoundary>
  )
}

function GltfParts({ url, ...props }: AnatomyModelProps & { url: string }) {
  const { scene } = useGLTF(url)

  const nodes = useMemo<NodeMap>(() => {
    const map = new Map<string, Object3D>()
    for (const s of props.structures) {
      const nodeName = s.modelNode ?? s.id
      const node = scene.getObjectByName(nodeName)
      if (node) {
        // Klonen, damit die Original-Szene im Cache unverändert bleibt.
        map.set(s.id, node.clone(true))
      } else {
        console.warn(`Knoten „${nodeName}“ fehlt im Modell – Platzhalter für „${s.name}“.`)
      }
    }
    return map
  }, [scene, props.structures])

  return <Parts {...props} nodes={nodes} />
}

function Parts({ structures, highlights, dimOthers, opacity = 1, explode = 0, explodeScope = 'all', selectedId = null, attachmentZones, onSelect, nodes }: AnatomyModelProps & { nodes: NodeMap }) {
  return (
    <>
      {structures.map((s) => (
        <AnatomyPart
          key={s.id}
          structure={s}
          node={nodes.get(s.id) ?? null}
          highlight={highlights.get(s.id) ?? null}
          dimmed={dimOthers && !highlights.has(s.id)}
          opacity={opacity}
          explode={explodeAmountFor(s.id, explode, explodeScope, selectedId)}
          zones={attachmentZones?.get(s.id)}
          onSelect={onSelect}
        />
      ))}
    </>
  )
}
