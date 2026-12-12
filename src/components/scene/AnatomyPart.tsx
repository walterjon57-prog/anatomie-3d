import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { BufferGeometry, Box3, DoubleSide, Float32BufferAttribute, Matrix4, MeshStandardMaterial, Vector3, type Group, type Mesh, type Object3D } from 'three'
import type { AnatomyStructure, PartHighlight } from '../../types/anatomy'
import { createPrimitiveGeometry } from '../../utils/createPrimitiveGeometry'
import { ATTACHMENT_STYLE, type AttachmentKind } from '../../data/muscleAttachments'
import { collectPatch, nearestVertex, type AttachmentZone, type MeshData } from '../../utils/attachments'
import { explodeOffset } from '../../utils/sectionView'

interface AnatomyPartProps {
  structure: AnatomyStructure
  /** Knoten aus dem GLB-Modell. Fehlt er, werden die Platzhalter-Formen gezeigt. */
  node: Object3D | null
  highlight: PartHighlight | null
  /** true → Struktur wird halbtransparent abgeblendet. */
  dimmed: boolean
  /** Grunddeckkraft (0–1) für nicht hervorgehobene Strukturen. */
  opacity: number
  /** Explosionsansicht (0–1): Teile rücken vom Körpermittelpunkt weg. */
  explode?: number
  /** Farbige Ursprungs-/Ansatzzonen auf diesem Knochen (Modellkoordinaten). */
  zones?: readonly AttachmentZone[]
  onSelect: (id: string) => void
}

/** Leuchtfarbe und -stärke je Hervorhebung. */
const HIGHLIGHT_STYLE: Record<PartHighlight | 'hover', { emissive: string; intensity: number }> = {
  selected: { emissive: '#3b82f6', intensity: 0.45 },
  'selected-ghost': { emissive: '#3b82f6', intensity: 0.45 },
  attachment: { emissive: '#000000', intensity: 0 },
  correct: { emissive: '#22c55e', intensity: 0.55 },
  wrong: { emissive: '#ef4444', intensity: 0.6 },
  hover: { emissive: '#60a5fa', intensity: 0.25 },
}

/** Deckkraft des gewählten Muskels, solange Ursprung und Ansatz am Skelett sichtbar sind. */
const GHOST_OPACITY = 0.5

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
  const value = highlight === 'selected-ghost' ? GHOST_OPACITY : highlight !== null ? 1 : dimmed ? 0.3 * opacity : opacity
  const transparent = value < 1
  if (material.transparent !== transparent) {
    material.transparent = transparent
    material.depthWrite = !transparent
    material.needsUpdate = true
  }
  material.opacity = value
}

/** Eine anklickbare Struktur mit Hover- und Auswahl-Hervorhebung. */
export function AnatomyPart({ structure, node, highlight, dimmed, opacity, explode = 0, zones, onSelect }: AnatomyPartProps) {
  const groupRef = useRef<Group>(null)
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

  // Mittelpunkt der Struktur (Modellkoordinaten) – einmalig bestimmt, Basis der Explosionsrichtung.
  const center = useMemo<[number, number, number]>(() => {
    if (node) {
      const box = new Box3().setFromObject(node)
      if (!box.isEmpty()) {
        const c = box.getCenter(new Vector3())
        return [c.x, c.y, c.z]
      }
    }
    const ms = structure.placeholderMeshes
    if (ms.length === 0) return [0, 1.5, 0]
    const sum = ms.reduce((a, m) => [a[0] + m.position[0], a[1] + m.position[1], a[2] + m.position[2]], [0, 0, 0])
    return [sum[0] / ms.length, sum[1] / ms.length, sum[2] / ms.length]
  }, [node, structure.placeholderMeshes])

  useLayoutEffect(() => {
    const [x, y, z] = explodeOffset(center, explode)
    groupRef.current?.position.set(x, y, z)
  }, [center, explode])

  const patches = useAttachmentPatches(node, groupRef, zones)

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation() // nur das vorderste Objekt reagiert
    onSelect(structure.id)
  }

  return (
    <group
      ref={groupRef}
      name={structure.id}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {patches.map((patch, i) => (
        <mesh key={i} geometry={patch.geometry} renderOrder={2} raycast={() => null}>
          <meshBasicMaterial color={ATTACHMENT_STYLE[patch.kind].color} side={DoubleSide} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
        </mesh>
      ))}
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

interface Patch {
  kind: AttachmentKind
  geometry: BufferGeometry
}

/**
 * Farbige Flächen für Ursprung/Ansatz: Dreiecke des Knochens um den nächsten Eckpunkt der Zone.
 * Berechnet in Koordinaten der Gruppe, damit die Flächen bei der Explosionsansicht mitwandern.
 */
function useAttachmentPatches(node: Object3D | null, groupRef: React.RefObject<Group | null>, zones?: readonly AttachmentZone[]) {
  const [patches, setPatches] = useState<Patch[]>([])

  useLayoutEffect(() => {
    const group = groupRef.current
    if (!node || !group || !zones || zones.length === 0) {
      setPatches([])
      return
    }
    group.updateWorldMatrix(true, true)
    const toGroup = new Matrix4().copy(group.matrixWorld).invert()
    const meshes: MeshData[] = []
    node.traverse((obj) => {
      const mesh = obj as Mesh
      if (!mesh.isMesh) return
      const attr = mesh.geometry.getAttribute('position')
      const m = new Matrix4().multiplyMatrices(toGroup, mesh.matrixWorld)
      const v = new Vector3()
      const positions = new Float32Array(attr.count * 3)
      for (let i = 0; i < attr.count; i++) {
        v.fromBufferAttribute(attr, i).applyMatrix4(m)
        positions.set([v.x, v.y, v.z], i * 3)
      }
      meshes.push({ positions, index: mesh.geometry.index ? mesh.geometry.index.array : null })
    })

    const next: Patch[] = []
    for (const zone of zones) {
      const nearest = nearestVertex(meshes, zone.point)
      if (!nearest) continue
      const tris = collectPatch(meshes, nearest.position, zone.radius)
      if (tris.length === 0) continue
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new Float32BufferAttribute(tris, 3))
      next.push({ kind: zone.kind, geometry })
    }
    setPatches(next)
    return () => next.forEach((p) => p.geometry.dispose())
  }, [node, groupRef, zones])

  return patches
}
