import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { structures } from '../../data/structures'
import { AnatomyPart } from './AnatomyPart'

interface AnatomySceneProps {
  selectedId: string | null
  onSelect: (id: string | null) => void
}

/** 3D-Ansicht: Kamera, Licht, Steuerung und das Platzhaltermodell. */
export function AnatomyScene({ selectedId, onSelect }: AnatomySceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [2.5, 2.2, 4.5], fov: 45 }}
      onPointerMissed={() => onSelect(null)} // Klick ins Leere hebt die Auswahl auf
    >
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <hemisphereLight args={['#dbeafe', '#1e293b', 0.6]} />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} />

      <group position={[0, -0.2, 0]}>
        {structures.map((s) => (
          <AnatomyPart
            key={s.id}
            structure={s}
            selected={s.id === selectedId}
            dimmed={selectedId !== null && s.id !== selectedId}
            onSelect={onSelect}
          />
        ))}
        <ContactShadows position={[0, -0.25, 0]} opacity={0.5} scale={6} blur={2.5} far={4} />
      </group>

      {/* Drehen: linke Maustaste · Zoomen: Mausrad · Verschieben: rechte Maustaste */}
      <OrbitControls makeDefault target={[0, 1.5, 0]} minDistance={1.5} maxDistance={10} enableDamping />
    </Canvas>
  )
}
