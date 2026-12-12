import { useState } from 'react'
import { useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { AnatomyStructure } from '../../types/anatomy'
import { PrimitiveGeometry } from './PrimitiveGeometry'

interface AnatomyPartProps {
  structure: AnatomyStructure
  selected: boolean
  /** true, wenn eine andere Struktur ausgewählt ist → diese wird abgeblendet. */
  dimmed: boolean
  onSelect: (id: string) => void
}

/** Eine anklickbare Struktur mit Hover- und Auswahl-Hervorhebung. */
export function AnatomyPart({ structure, selected, dimmed, onSelect }: AnatomyPartProps) {
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation() // nur das vorderste Objekt reagiert
    onSelect(structure.id)
  }

  const emissive = selected ? '#3b82f6' : hovered ? '#60a5fa' : '#000000'
  const emissiveIntensity = selected ? 0.45 : hovered ? 0.25 : 0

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
      {structure.meshes.map((mesh, i) => (
        <mesh key={i} position={mesh.position} rotation={mesh.rotation} scale={mesh.scale} castShadow receiveShadow>
          <PrimitiveGeometry shape={mesh.shape} args={mesh.args} />
          <meshStandardMaterial
            color={structure.color}
            emissive={emissive}
            emissiveIntensity={emissiveIntensity}
            roughness={0.55}
            transparent
            opacity={dimmed ? 0.35 : 1}
          />
        </mesh>
      ))}
    </group>
  )
}
