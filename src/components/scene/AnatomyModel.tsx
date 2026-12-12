import { Suspense, useMemo } from 'react'
import { Html, useGLTF } from '@react-three/drei'
import type { Object3D } from 'three'
import { modelSource } from '../../data/modelSource'
import type { AnatomyStructure } from '../../types/anatomy'
import { AnatomyPart } from './AnatomyPart'
import { ModelErrorBoundary } from './ModelErrorBoundary'

interface AnatomyModelProps {
  structures: AnatomyStructure[]
  selectedId: string | null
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
      <Suspense
        fallback={
          <Html center>
            <div className="scene-loading">3D-Modell wird geladen …</div>
          </Html>
        }
      >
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

function Parts({ structures, selectedId, onSelect, nodes }: AnatomyModelProps & { nodes: NodeMap }) {
  return (
    <>
      {structures.map((s) => (
        <AnatomyPart
          key={s.id}
          structure={s}
          node={nodes.get(s.id) ?? null}
          selected={s.id === selectedId}
          dimmed={selectedId !== null && s.id !== selectedId}
          onSelect={onSelect}
        />
      ))}
    </>
  )
}
