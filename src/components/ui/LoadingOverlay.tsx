import { useProgress } from '@react-three/drei'

/** Zeigt den Ladefortschritt der 3D-Modelle über der Ansicht an. */
export function LoadingOverlay() {
  const { active, progress } = useProgress()
  if (!active) return null
  return (
    <div className="scene-loading" role="status">
      3D-Modell wird geladen … {Math.round(progress)} %
    </div>
  )
}
