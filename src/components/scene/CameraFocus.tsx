import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Box3, MathUtils, PerspectiveCamera, Vector3 } from 'three'

/** Der Teil von OrbitControls, den wir brauchen. */
interface OrbitControlsLike {
  target: Vector3
  minDistance: number
  update: () => void
}

interface CameraFocusProps {
  /** ID der Struktur, auf die die Kamera zufahren soll (null = nichts tun). */
  focusId: string | null
  /** Ändert sich der Wert, wird erneut auf dieselbe Struktur gefahren. */
  refocusKey?: number
  /** Explosionswert: ändert sich die Lage der Struktur dadurch, fährt die Kamera mit. */
  explode?: number
}

const box = new Box3()
const size = new Vector3()

/**
 * Fährt die Kamera sanft auf die gewählte Struktur: Blickziel = Mittelpunkt,
 * Abstand passend zur Größe. Die Blickrichtung bleibt erhalten.
 * Muss innerhalb des <Canvas> mit `<OrbitControls makeDefault />` stehen.
 */
export function CameraFocus({ focusId, refocusKey = 0, explode = 0 }: CameraFocusProps) {
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const controls = useThree((s) => s.controls) as OrbitControlsLike | null
  const goal = useRef<{ target: Vector3; distance: number } | null>(null)

  useEffect(() => {
    if (!focusId) {
      goal.current = null
      return
    }
    const object = scene.getObjectByName(focusId)
    if (!object) return
    box.setFromObject(object)
    if (box.isEmpty()) return
    const target = box.getCenter(new Vector3())
    box.getSize(size)
    const radius = Math.max(size.length() / 2, 0.05)
    const fov = MathUtils.degToRad(camera.fov)
    // Etwas Rand lassen; nicht näher als minDistance heranfahren.
    const distance = Math.max((radius / Math.sin(fov / 2)) * 1.3, controls?.minDistance ?? 0)
    goal.current = { target, distance }
  }, [focusId, refocusKey, explode, scene, camera, controls])

  useFrame((_, delta) => {
    const g = goal.current
    if (!g || !controls) return
    const t = 1 - Math.exp(-6 * delta) // framerate-unabhängiges Abklingen
    controls.target.lerp(g.target, t)
    const offset = camera.position.clone().sub(controls.target)
    const current = offset.length()
    offset.setLength(MathUtils.lerp(current, g.distance, t))
    camera.position.copy(controls.target).add(offset)
    controls.update()
    // Fertig, sobald Ziel und Abstand nahezu erreicht sind.
    if (controls.target.distanceTo(g.target) < 0.005 && Math.abs(current - g.distance) < 0.01) goal.current = null
  })

  return null
}
