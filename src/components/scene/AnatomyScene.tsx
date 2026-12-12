import { useCallback, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { AnatomyStructure, PartHighlight } from '../../types/anatomy'
import { AnatomyModel } from './AnatomyModel'
import { CameraFocus } from './CameraFocus'
import { LabelProjector } from './LabelProjector'
import { StructureLabels } from './StructureLabels'

interface AnatomySceneProps {
  structures: AnatomyStructure[]
  highlights: ReadonlyMap<string, PartHighlight>
  dimOthers: boolean
  onSelect: (id: string) => void
  /** Struktur, auf die die Kamera zufahren soll (z. B. die Auswahl). */
  focusId?: string | null
  /** Klick ins Leere (kein Objekt getroffen). */
  onBackgroundClick?: () => void
  /** Namen der sichtbaren Strukturen im Modell einblenden. */
  showLabels?: boolean
  /** Grunddeckkraft (0–1) der nicht hervorgehobenen Strukturen. */
  opacity?: number
}

/** 3D-Ansicht: Kamera, Licht, Steuerung und das Anatomie-Modell. */
export function AnatomyScene({
  structures,
  highlights,
  dimOthers,
  onSelect,
  focusId = null,
  onBackgroundClick,
  showLabels = false,
  opacity = 1,
}: AnatomySceneProps) {
  const [labelElements] = useState(() => new Map<string, HTMLElement>())
  const registerLabel = useCallback(
    (id: string, el: HTMLElement | null) => {
      if (el) labelElements.set(id, el)
      else labelElements.delete(id)
    },
    [labelElements],
  )
  const labelIds = useMemo(() => structures.map((s) => s.id), [structures])

  return (
    <>
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [2.5, 2.2, 4.5], fov: 45 }}
      onPointerMissed={() => onBackgroundClick?.()}
    >
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <hemisphereLight args={['#dbeafe', '#1e293b', 0.6]} />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} />

      <group position={[0, -0.2, 0]}>
        <AnatomyModel structures={structures} highlights={highlights} dimOthers={dimOthers} opacity={opacity} onSelect={onSelect} />
        <ContactShadows position={[0, -0.25, 0]} opacity={0.5} scale={6} blur={2.5} far={4} />
      </group>

      {/* Maus: Drehen links · Zoomen Mausrad · Verschieben rechts. Touch: ein Finger dreht, zwei Finger zoomen/verschieben (OrbitControls-Standard). */}
      <OrbitControls makeDefault target={[0, 1.5, 0]} minDistance={1.5} maxDistance={10} enableDamping />
      <CameraFocus focusId={focusId} />
      <LabelProjector ids={labelIds} elements={labelElements} enabled={showLabels} priorityId={focusId} />
    </Canvas>
    {showLabels && <StructureLabels structures={structures} register={registerLabel} selectedId={focusId} />}
    </>
  )
}
