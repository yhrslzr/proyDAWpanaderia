// ─── HeaderPan ────────────────────────────────────────────────────────────────
// Sección héroe con título, descripción y botón de restablecimiento.

interface HeaderPanProps {
  onResetData: () => void
}

export function HeaderPan({ onResetData }: HeaderPanProps) {
  return (
    <header className="hero-section">
      <div>
        <span className="eyebrow">Sistema de Panadería</span>
        <h1>Gestión de productos</h1>
        <p>Crea, edita, filtra y busca productos del catálogo con estadísticas en tiempo real.</p>
      </div>
      <div className="hero-actions">
        <button type="button" onClick={onResetData} className="button secondary">
          Restablecer ejemplo
        </button>
      </div>
    </header>
  )
}

export default HeaderPan