// ─── CardPan ──────────────────────────────────────────────────────────────────
// Tarjeta individual que muestra la información de un producto.

import type { Product } from '../interfaces/Interfaces'

interface CardPanProps {
  producto: Product
  onEditar: (producto: Product) => void
  onEliminar: (id: string) => void
}

export function CardPan({ producto, onEditar, onEliminar }: CardPanProps) {
  return (
    <article className="product-card">
      {producto.imagen && (
        <img src={producto.imagen} alt={producto.nombre} />
      )}

      <div className="product-content">
        <div className="product-title-group">
          <h3>{producto.nombre}</h3>
          <span className="category-badge">{producto.categoria}</span>
        </div>

        <p>{producto.descripcion}</p>

        <div className="product-meta">
          <strong>${producto.precio.toFixed(0)}</strong>
          <div className="product-actions">
            <button
              type="button"
              className="action edit"
              onClick={() => onEditar(producto)}
            >
              Editar
            </button>
            <button
              type="button"
              className="action delete"
              onClick={() => onEliminar(producto.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default CardPan