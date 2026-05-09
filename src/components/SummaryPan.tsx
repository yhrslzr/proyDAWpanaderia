// ─── SummaryPan ───────────────────────────────────────────────────────────────
// Cuadrícula de resumen: estadísticas, filtro por categoría y buscador.

import type { Category } from '../types/types.index'
import { CATEGORY_OPTIONS } from '../hooks/usePan'

interface SummaryPanProps {
  totalProductos: number
  precioPromedio: number
  busqueda: string
  onBusquedaChange: (value: string) => void
  filtroCategoria: 'Todas' | Category
  onFiltroCategoriaChange: (value: 'Todas' | Category) => void
}

export function SummaryPan({
  totalProductos,
  precioPromedio,
  busqueda,
  onBusquedaChange,
  filtroCategoria,
  onFiltroCategoriaChange,
}: SummaryPanProps) {
  return (
    <section className="summary-grid">
      {/* Estadística: total de productos */}
      <article className="summary-card">
        <h2>Total de productos</h2>
        <p>{totalProductos}</p>
      </article>

      {/* Estadística: precio promedio */}
      <article className="summary-card">
        <h2>Precio promedio</h2>
        <p>${precioPromedio.toFixed(0)}</p>
      </article>

      {/* Filtro por categoría */}
      <article className="summary-card">
        <h2>Filtrar por categoría</h2>
        <div className="category-buttons">
          <button
            type="button"
            className={filtroCategoria === 'Todas' ? 'active' : ''}
            onClick={() => onFiltroCategoriaChange('Todas')}
          >
            Todas
          </button>
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={filtroCategoria === option ? 'active' : ''}
              onClick={() => onFiltroCategoriaChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </article>

      {/* Buscador rápido */}
      <article className="summary-card">
        <h2>Búsqueda rápida</h2>
        <input
          type="search"
          placeholder="Buscar por nombre o descripción"
          value={busqueda}
          onChange={(event) => onBusquedaChange(event.target.value)}
        />
      </article>
    </section>
  )
}

export default SummaryPan