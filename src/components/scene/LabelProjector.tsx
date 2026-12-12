import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Raycaster, Vector3, type Mesh, type Object3D } from 'three'
import { getLabelAnchor } from '../../utils/labelAnchor'

interface LabelProjectorProps {
  /** IDs der Strukturen, die eine Beschriftung bekommen. */
  ids: string[]
  /** DOM-Elemente der Beschriftungen (ID → Element); werden direkt positioniert. */
  elements: ReadonlyMap<string, HTMLElement>
  enabled: boolean
  /** Hat beim Ausdünnen Vorrang und wird immer gezeigt. */
  priorityId?: string | null
}

const point = new Vector3()
const raycaster = new Raycaster()
const direction = new Vector3()
const meshes: Mesh[] = []

/** Prüft per Strahl von der Kamera zum Anker, ob eine andere Struktur davor liegt. */
function isOccluded(scene: Object3D, camera: Object3D, anchor: Vector3, id: string, structureIds: ReadonlySet<string>) {
  direction.copy(anchor).sub(camera.position)
  const distance = direction.length()
  raycaster.set(camera.position, direction.normalize())
  raycaster.far = distance
  meshes.length = 0
  scene.traverseVisible((o) => {
    if ((o as Mesh).isMesh) meshes.push(o as Mesh)
  })
  const hit = raycaster.intersectObjects(meshes, false)[0]
  if (!hit) return false
  // Besitzer des Treffers = nächster Vorfahre mit Struktur-ID (Boden, Schatten: keiner → ignorieren).
  for (let o: Object3D | null = hit.object; o; o = o.parent) {
    if (structureIds.has(o.name)) return o.name !== id && hit.distance < distance - 0.01
  }
  return false
}

/**
 * Projiziert den Mittelpunkt jeder Struktur auf den Bildschirm und schreibt die
 * Position imperativ in die DOM-Beschriftungen (kein React-Render pro Frame).
 * Muss innerhalb des <Canvas> stehen; die Texte selbst liegen als normales DOM darüber.
 */
export function LabelProjector({ ids, elements, enabled, priorityId = null }: LabelProjectorProps) {
  const scene = useThree((s) => s.scene)
  const anchors = useRef(new Map<string, Vector3>())
  // Verdeckung je Struktur; gedrosselt (ein Strahl pro Frame) aktualisiert.
  const occlusion = useRef(new Map<string, { hidden: boolean; at: number; cam: string }>())
  const structureIds = useRef<ReadonlySet<string>>(new Set())

  // Anker neu berechnen, wenn sich die Strukturen ändern (z. B. Modell geladen).
  useEffect(() => {
    anchors.current.clear()
    occlusion.current.clear()
    structureIds.current = new Set(ids)
  }, [ids, scene])

  useFrame(({ camera, size, clock }) => {
    if (!enabled) return
    const now = clock.elapsedTime
    const camKey = camera.matrixWorld.elements.map((v) => v.toFixed(3)).join()
    let raysLeft = 1 // ein Verdeckungsstrahl pro Frame
    const placed: { x: number; y: number; w: number; h: number }[] = []
    // Gewählte Struktur zuerst, damit sie nie verdrängt wird.
    const order = priorityId && ids.includes(priorityId) ? [priorityId, ...ids.filter((i) => i !== priorityId)] : ids
    for (const id of order) {
      const el = elements.get(id)
      if (!el) continue
      let anchor = anchors.current.get(id)
      if (!anchor) {
        const object = scene.getObjectByName(id)
        if (!object) {
          el.style.display = 'none'
          continue
        }
        scene.updateMatrixWorld()
        const found = getLabelAnchor(object)
        if (!found) {
          el.style.display = 'none'
          continue
        }
        anchor = found
        anchors.current.set(id, anchor)
      }
      point.copy(anchor).project(camera)
      let occluded = false
      if (id !== priorityId && point.z < 1 && Math.abs(point.x) <= 1.05 && Math.abs(point.y) <= 1.05) {
        let entry = occlusion.current.get(id)
        // Neu prüfen, wenn die Kamera sich bewegt hat oder der Wert älter als 1 s ist.
        if ((!entry || entry.cam !== camKey || now - entry.at > 1) && raysLeft > 0) {
          raysLeft--
          entry = { hidden: isOccluded(scene, camera, anchor, id, structureIds.current), at: now, cam: camKey }
          occlusion.current.set(id, entry)
        }
        occluded = entry?.hidden ?? false
      }
      // z > 1: hinter der Kamera bzw. außerhalb des Sichtbereichs.
      let visible = !occluded && point.z < 1 && Math.abs(point.x) <= 1.05 && Math.abs(point.y) <= 1.05
      const x = ((point.x + 1) / 2) * size.width
      const y = ((1 - point.y) / 2) * size.height
      if (visible) {
        // Grobe Größe ohne Layout-Messung; bei Überlappung mit schon platzierten Labels ausblenden.
        const w = (el.textContent?.length ?? 8) * 6.5 + 14
        const h = 20
        const overlaps = placed.some((p) => Math.abs(p.x - x) < (p.w + w) / 2 && Math.abs(p.y - y) < (p.h + h) / 2)
        if (overlaps && id !== priorityId) visible = false
        else placed.push({ x, y, w, h })
      }
      el.style.display = visible ? '' : 'none'
      if (visible) el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }
  })

  return null
}
