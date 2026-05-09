// ─── FormPan ──────────────────────────────────────────────────────────────────
// Formulario para agregar o editar un producto.

import type { Category } from '../types/types.index'
import { CATEGORY_OPTIONS } from '../hooks/usePan'

interface FormPanProps {
  // Valores del formulario
  nombre: string
  descripcion: string
  precio: string
  categoria: Category
  imagen: string
  editId: string | null
  error: string

  // Setters
  onNombreChange: (value: string) => void
  onDescripcionChange: (value: string) => void
  onPrecioChange: (value: string) => void
  onCategoriaChange: (value: Category) => void
  onImagenChange: (value: string) => void

  // Handlers
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onReset: () => void
}

export function FormPan({
  nombre,
  descripcion,
  precio,
  categoria,
  imagen,
  editId,
  error,
  onNombreChange,
  onDescripcionChange,
  onPrecioChange,
  onCategoriaChange,
  onImagenChange,
  onSubmit,
  onReset,
}: FormPanProps) {
  return (
    <article className="product-form card">
      <div className="form-header">
        <h2>{editId ? 'Editar producto' : 'Agregar nuevo producto'}</h2>
        <span>
          {editId
            ? 'Actualiza los datos y guarda.'
            : 'Registra un producto con precio y categoría.'}
        </span>
      </div>

      <form onSubmit={onSubmit}>
        <label>
          Nombre
          <input
            value={nombre}
            onChange={(event) => onNombreChange(event.target.value)}
            placeholder="Ej. Pan integral"
          />
        </label>

        <label>
          Descripción
          <textarea
            value={descripcion}
            onChange={(event) => onDescripcionChange(event.target.value)}
            placeholder="Ingredientes o sabor"
          />
        </label>

        <label>
          Precio
          <input
            type="number"
            min="1"
            step="100"
            value={precio}
            onChange={(event) => onPrecioChange(event.target.value)}
            placeholder="Precio en pesos"
          />
        </label>

        <label>
          Categoría
          <select
            value={categoria}
            onChange={(event) => onCategoriaChange(event.target.value as Category)}
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label>
          URL de imagen (opcional)
          <input
            value={imagen}
            onChange={(event) => onImagenChange(event.target.value)}
            placeholder="https://..."
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="button primary">
            {editId ? 'Guardar cambios' : 'Agregar producto'}
          </button>
          <button type="button" className="button outline" onClick={onReset}>
            Limpiar
          </button>
        </div>
      </form>
    </article>
  )
}

export default FormPan