import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Box3, Vector3 } from 'three'

interface LabelProjectorProps {
  /** IDs der Strukturen, die eine Beschriftung bekommen. */
  ids: string[]
  /** DOM-Elemente der Beschriftungen (ID → Element); werden direkt positioniert. */
  elements: ReadonlyMap<string, HTMLElement>
  enabled: boolean
  /** Hat beim Ausdünnen Vorrang und wird immer gezeigt. */
  priorityId?: string | null
}

const box = new Box3()
const point = new Vector3()

/**
 * Projiziert den Mittelpunkt jeder Struktur auf den Bildschirm und schreibt die
 * Position imperativ in die DOM-Beschriftungen (kein React-Render pro Frame).
 * Muss innerhalb des <Canvas> stehen; die Texte selbst liegen als normales DOM darüber.
 */
export function LabelProjector({ ids, elements, enabled, priorityId = null }: LabelProjectorProps) {
  const scene = useThree((s) => s.scene)
  const anchors = useRef(new Map<string, Vector3>())

  // Anker neu berechnen, wenn sich die Strukturen ändern (z. B. Modell geladen).
  useEffect(() => {
    anchors.current.clear()
  }, [ids, scene])

  useFrame(({ camera, size }) => {
    if (!enabled) return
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
        box.setFromObject(object)
        if (box.isEmpty()) {
          el.style.display = 'none'
          continue
        }
        anchor = box.getCenter(new Vector3())
        anchors.current.set(id, anchor)
      }
      point.copy(anchor).project(camera)
      // z > 1: hinter der Kamera bzw. außerhalb des Sichtbereichs.
      let visible = point.z < 1 && Math.abs(point.x) <= 1.05 && Math.abs(point.y) <= 1.05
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
