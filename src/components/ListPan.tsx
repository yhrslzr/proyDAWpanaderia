// ─── ListPan ──────────────────────────────────────────────────────────────────
// Lista de productos filtrados con control de ordenamiento y estado vacío.

import type { Product } from '../interfaces/Interfaces'
import { CardPan } from './CardPan'

interface ListPanProps {
  productos: Product[]
  orden: 'nombre' | 'precio'
  onOrdenChange: (value: 'nombre' | 'precio') => void
  onEditar: (producto: Product) => void
  onEliminar: (id: string) => void
}

export function ListPan({
  productos,
  orden,
  onOrdenChange,
  onEditar,
  onEliminar,
}: ListPanProps) {
  return (
    <article className="product-list card">
      {/* Encabezado con contador y selector de orden */}
      <div className="list-header">
        <div>
          <h2>Productos</h2>
          <span>{productos.length} elementos encontrados</span>
        </div>
        <label>
          Ordenar por
          <select
            value={orden}
            onChange={(event) =>
              onOrdenChange(event.target.value as 'nombre' | 'precio')
            }
          >
            <option value="nombre">Nombre</option>
            <option value="precio">Precio</option>
          </select>
        </label>
      </div>

      {/* Estado vacío */}
      {productos.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron productos con esos filtros.</p>
        </div>
      ) : (
        <div className="product-grid">
          {productos.map((producto) => (
            <CardPan
              key={producto.id}
              producto={producto}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </div>
      )}
    </article>
  )
}

export default ListPan