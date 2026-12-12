import { Component, type ReactNode } from 'react'

interface Props {
  fallback: ReactNode
  children: ReactNode
}

/** Fängt Ladefehler des 3D-Modells ab und zeigt stattdessen den Fallback. */
export class ModelErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D-Modell konnte nicht geladen werden – Platzhalter werden angezeigt.', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
