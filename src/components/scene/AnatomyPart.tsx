import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { MeshStandardMaterial, type Mesh, type Object3D } from 'three'
import type { AnatomyStructure, PartHighlight } from '../../types/anatomy'
import { createPrimitiveGeometry } from '../../utils/createPrimitiveGeometry'

interface AnatomyPartProps {
  structure: AnatomyStructure
  /** Knoten aus dem GLB-Modell. Fehlt er, werden die Platzhalter-Formen gezeigt. */
  node: Object3D | null
  highlight: PartHighlight | null
  /** true → Struktur wird halbtransparent abgeblendet. */
  dimmed: boolean
  /** Grunddeckkraft (0–1) für nicht hervorgehobene Strukturen. */
  opacity: number
  onSelect: (id: string) => void
}

/** Leuchtfarbe und -stärke je Hervorhebung. */
const HIGHLIGHT_STYLE: Record<PartHighlight | 'hover', { emissive: string; intensity: number }> = {
  selected: { emissive: '#3b82f6', intensity: 0.45 },
  correct: { emissive: '#22c55e', intensity: 0.55 },
  wrong: { emissive: '#ef4444', intensity: 0.6 },
  hover: { emissive: '#60a5fa', intensity: 0.25 },
}

interface HighlightState {
  color: string
  highlight: PartHighlight | null
  hovered: boolean
  dimmed: boolean
  opacity: number
}

/** Setzt Farbe, Hervorhebung und Transparenz eines Three.js-Materials (imperativ). */
function applyHighlight(material: MeshStandardMaterial, { color, highlight, hovered, dimmed, opacity }: HighlightState) {
  const style = HIGHLIGHT_STYLE[highlight ?? 'hover']
  const glow = highlight !== null || hovered
  material.color.set(color)
  material.emissive.set(glow ? style.emissive : '#000000')
  material.emissiveIntensity = glow ? style.intensity : 0
  // Hervorgehobene Strukturen bleiben deckend; die übrigen folgen dem Regler.
  const value = highlight !== null ? 1 : dimmed ? 0.3 * opacity : opacity
  const transparent = value < 1
  if (material.transparent !== transparent) {
    material.transparent = transparent
    material.depthWrite = !transparent
    material.needsUpdate = true
  }
  material.opacity = value
}

/** Eine anklickbare Struktur mit Hover- und Auswahl-Hervorhebung. */
export function AnatomyPart({ structure, node, highlight, dimmed, opacity, onSelect }: AnatomyPartProps) {
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  // Ein Material pro Struktur – für GLB-Meshes und Platzhalter gleichermaßen.
  const material = useMemo(() => new MeshStandardMaterial({ roughness: 0.55 }), [])
  useEffect(() => () => material.dispose(), [material])

  useLayoutEffect(() => {
    applyHighlight(material, { color: structure.color, highlight, hovered, dimmed, opacity })
  }, [material, structure.color, highlight, hovered, dimmed, opacity])

  // GLB-Meshes auf das Struktur-Material umstellen.
  useLayoutEffect(() => {
    node?.traverse((obj) => {
      const mesh = obj as Mesh
      if (mesh.isMesh) {
        mesh.material = material
        mesh.castShadow = true
        mesh.receiveShadow = true
      }
    })
  }, [node, material])

  const placeholderGeometries = useMemo(
    () => (node ? [] : structure.placeholderMeshes.map((def) => createPrimitiveGeometry(def))),
    [node, structure.placeholderMeshes],
  )
  useEffect(() => () => placeholderGeometries.forEach((g) => g.dispose()), [placeholderGeometries])

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation() // nur das vorderste Objekt reagiert
    onSelect(structure.id)
  }

  return (
    <group
      name={structure.id}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {node ? (
        <primitive object={node} />
      ) : (
        structure.placeholderMeshes.map((def, i) => (
          <mesh
            key={i}
            geometry={placeholderGeometries[i]}
            material={material}
            position={def.position}
            rotation={def.rotation}
            scale={def.scale}
            castShadow
            receiveShadow
          />
        ))
      )}
    </group>
  )
}
