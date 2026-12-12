/** Kopfzeile mit Titel und Steuerungshinweisen. */
export function Header() {
  return (
    <header className="app-header">
      <h1>Anatomie 3D</h1>
      <p className="app-header__hint">
        <span>Ziehen: drehen</span>
        <span>Mausrad: zoomen</span>
        <span>Rechtsklick + Ziehen: verschieben</span>
        <span>Klick: Struktur auswählen</span>
      </p>
    </header>
  )
}
