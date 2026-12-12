import type { PrimitiveMesh } from '../../types/anatomy'

/** Erzeugt die passende Three.js-Geometrie für eine Grundform. */
export function PrimitiveGeometry({ shape, args }: Pick<PrimitiveMesh, 'shape' | 'args'>) {
  switch (shape) {
    case 'sphere':
      return <sphereGeometry args={args as [number, number, number]} />
    case 'capsule':
      return <capsuleGeometry args={args as [number, number, number, number]} />
    case 'box':
      return <boxGeometry args={args as [number, number, number]} />
    case 'cylinder':
      return <cylinderGeometry args={args as [number, number, number, number]} />
    case 'torus':
      return <torusGeometry args={args as [number, number, number, number]} />
  }
}
