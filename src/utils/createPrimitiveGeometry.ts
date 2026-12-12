import { BoxGeometry, BufferGeometry, CapsuleGeometry, CylinderGeometry, SphereGeometry, TorusGeometry } from 'three'
import type { PrimitiveMesh } from '../types/anatomy'

/**
 * Erzeugt die Three.js-Geometrie für eine Platzhalter-Grundform.
 * Wird sowohl in der App als auch vom GLB-Generator-Skript verwendet.
 */
export function createPrimitiveGeometry({ shape, args }: Pick<PrimitiveMesh, 'shape' | 'args'>): BufferGeometry {
  switch (shape) {
    case 'sphere':
      return new SphereGeometry(...args)
    case 'capsule':
      return new CapsuleGeometry(...args)
    case 'box':
      return new BoxGeometry(...args)
    case 'cylinder':
      return new CylinderGeometry(...args)
    case 'torus':
      return new TorusGeometry(...args)
  }
}
