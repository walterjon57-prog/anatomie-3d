import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { MeshStandardMaterial, type Mesh, type Object3D } from 'three'
import type { AnatomyStructure } from '../../types/anatomy'
import { createPrimitiveGeometry } from '../../utils/createPrimitiveGeometry'

interface AnatomyPartProps {
  structure: AnatomyStructure
  /** Knoten aus dem GLB-Modell. Fehlt er, werden die Platzhalter-Formen gezeigt. */
  node: Object3D | null
  selected: boolean
  /** true, wenn eine andere Struktur ausgewählt ist → diese wird abgeblendet. */
  dimmed: boolean
  onSelect: (id: string) => void
}

interface HighlightState {
  color: string
  selected: boolean
  hovered: boolean
  dimmed: boolean
}

/** Setzt Farbe, Hervorhebung und Transparenz eines Three.js-Materials (imperativ). */
function applyHighlight(material: MeshStandardMaterial, { color, selected, hovered, dimmed }: HighlightState) {
  material.color.set(color)
  material.emissive.set(selected ? '#3b82f6' : hovered ? '#60a5fa' : '#000000')
  material.emissiveIntensity = selected ? 0.45 : hovered ? 0.25 : 0
  if (material.transparent !== dimmed) {
    material.transparent = dimmed
    material.depthWrite = !dimmed
    material.needsUpdate = true
  }
  material.opacity = dimmed ? 0.3 : 1
}

/** Eine anklickbare Struktur mit Hover- und Auswahl-Hervorhebung. */
export function AnatomyPart({ structure, node, selected, dimmed, onSelect }: AnatomyPartProps) {
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  // Ein Material pro Struktur – für GLB-Meshes und Platzhalter gleichermaßen.
  const material = useMemo(() => new MeshStandardMaterial({ roughness: 0.55 }), [])
  useEffect(() => () => material.dispose(), [material])

  useLayoutEffect(() => {
    applyHighlight(material, { color: structure.color, selected, hovered, dimmed })
  }, [material, structure.color, selected, hovered, dimmed])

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
