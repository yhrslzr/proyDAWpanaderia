import { 
  useEffect, 
  useMemo, 
  useState 
} from 'react'
import './App.css'

import type {
  Product,
} from './interfaces/Interfaces'

import type { 
  Category 
} from './types/types.index'

const CATEGORY_OPTIONS: Category[] = ['Pan', 'Pastel', 'Bebida', 'Galleta']

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    nombre: 'Baguette artesanal',
    descripcion: 'Pan crujiente con miga suave y corteza dorada.',
    precio: 2400,
    categoria: 'Pan',
    imagen: 'https://images.unsplash.com/photo-1512058564366-c9e5f37b2e8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p2',
    nombre: 'Medialuna glaseada',
    descripcion: 'Dulce y tierna, ideal para el desayuno.',
    precio: 1800,
    categoria: 'Pastel',
    imagen: 'https://images.unsplash.com/photo-1559628233-5576f9ae6705?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p3',
    nombre: 'Café expreso',
    descripcion: 'Café intenso para acompañar tus panes.',
    precio: 1500,
    categoria: 'Bebida',
    imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p4',
    nombre: 'Galleta de avena',
    descripcion: 'Crujiente con trozos de avena y chispas de chocolate.',
    precio: 1200,
    categoria: 'Galleta',
    imagen: 'https://images.unsplash.com/photo-1505253214955-3d7ff951d5a2?auto=format&fit=crop&w=800&q=80',
  },
]

const STORAGE_KEY = 'panaderia-productos'

function App() {
  const [productos, setProductos] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved) as Product[]
      } catch {
        return SAMPLE_PRODUCTS
      }
    }
    return SAMPLE_PRODUCTS
  })
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precio, setPrecio] = useState('')
  const [categoria, setCategoria] = useState<Category>('Pan')
  const [imagen, setImagen] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState<'Todas' | Category>('Todas')
  const [orden, setOrden] = useState<'nombre' | 'precio'>('nombre')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos))
  }, [productos])

  const productosFiltrados = useMemo(() => {
    return productos
      .filter((producto) => {
        const nombreMatch = producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
        const descripcionMatch = producto.descripcion.toLowerCase().includes(busqueda.toLowerCase())
        const categoriaMatch = filtroCategoria === 'Todas' || producto.categoria === filtroCategoria
        return (nombreMatch || descripcionMatch) && categoriaMatch
      })
      .sort((a, b) => {
        if (orden === 'precio') {
          return a.precio - b.precio
        }
        return a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' })
      })
  }, [productos, busqueda, filtroCategoria, orden])

  const totalProductos = productos.length
  const precioPromedio = totalProductos > 0 ? productos.reduce((sum, item) => sum + item.precio, 0) / totalProductos : 0

  function resetFormulario() {
    setNombre('')
    setDescripcion('')
    setPrecio('')
    setCategoria('Pan')
    setImagen('')
    setEditId(null)
    setError('')
  }

  function validarFormulario() {
    if (!nombre.trim()) {
      return 'El nombre es obligatorio.'
    }
    const valorPrecio = Number(precio)
    if (Number.isNaN(valorPrecio) || valorPrecio <= 0) {
      return 'El precio debe ser un número mayor que 0.'
    }
    if (!categoria) {
      return 'La categoría es obligatoria.'
    }
    return ''
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validation = validarFormulario()
    if (validation) {
      setError(validation)
      return
    }

    const nuevoProducto: Product = {
      id: editId ?? `prod-${Date.now()}`,
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: Number(precio),
      categoria,
      imagen: imagen.trim() || undefined,
    }

    setProductos((prev) => {
      if (editId) {
        return prev.map((item) => (item.id === editId ? nuevoProducto : item))
      }
      return [nuevoProducto, ...prev]
    })

    resetFormulario()
  }

  function handleEditar(producto: Product) {
    setEditId(producto.id)
    setNombre(producto.nombre)
    setDescripcion(producto.descripcion)
    setPrecio(producto.precio.toString())
    setCategoria(producto.categoria)
    setImagen(producto.imagen ?? '')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleEliminar(id: string) {
    if (window.confirm('¿Seguro que quieres eliminar este producto?')) {
      setProductos((prev) => prev.filter((producto) => producto.id !== id))
      if (editId === id) {
        resetFormulario()
      }
    }
  }

  function handleResetData() {
    if (window.confirm('Restablecer la lista de productos de muestra eliminará los cambios actuales.')) {
      setProductos(SAMPLE_PRODUCTS)
      resetFormulario()
    }
  }

  return (
    <main className="App">
      <header className="hero-section">
        <div>
          <span className="eyebrow">Sistema de Panadería</span>
          <h1>Gestión de productos</h1>
          <p>Crea, edita, filtra y busca productos del catálogo con estadísticas en tiempo real.</p>
        </div>
        <div className="hero-actions">
          <button type="button" onClick={handleResetData} className="button secondary">
            Restablecer ejemplo
          </button>
        </div>
      </header>

      <section className="summary-grid">
        <article className="summary-card">
          <h2>Total de productos</h2>
          <p>{totalProductos}</p>
        </article>
        <article className="summary-card">
          <h2>Precio promedio</h2>
          <p>${precioPromedio.toFixed(0)}</p>
        </article>
        <article className="summary-card">
          <h2>Filtrar por categoría</h2>
          <div className="category-buttons">
            <button
              type="button"
              className={filtroCategoria === 'Todas' ? 'active' : ''}
              onClick={() => setFiltroCategoria('Todas')}
            >
              Todas
            </button>
            {CATEGORY_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={filtroCategoria === option ? 'active' : ''}
                onClick={() => setFiltroCategoria(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </article>
        <article className="summary-card">
          <h2>Búsqueda rápida</h2>
          <input
            type="search"
            placeholder="Buscar por nombre o descripción"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </article>
      </section>

      <section className="main-grid">
        <article className="product-form card">
          <div className="form-header">
            <h2>{editId ? 'Editar producto' : 'Agregar nuevo producto'}</h2>
            <span>{editId ? 'Actualiza los datos y guarda.' : 'Registra un producto con precio y categoría.'}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Nombre
              <input value={nombre} onChange={(event) => setNombre(event.target.value)} placeholder="Ej. Pan integral" />
            </label>
            <label>
              Descripción
              <textarea value={descripcion} onChange={(event) => setDescripcion(event.target.value)} placeholder="Ingredientes o sabor" />
            </label>
            <label>
              Precio
              <input
                type="number"
                min="1"
                step="100"
                value={precio}
                onChange={(event) => setPrecio(event.target.value)}
                placeholder="Precio en pesos"
              />
            </label>
            <label>
              Categoría
              <select value={categoria} onChange={(event) => setCategoria(event.target.value as Category)}>
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              URL de imagen (opcional)
              <input value={imagen} onChange={(event) => setImagen(event.target.value)} placeholder="https://..." />
            </label>
            {error && <p className="form-error">{error}</p>}
            <div className="form-actions">
              <button type="submit" className="button primary">
                {editId ? 'Guardar cambios' : 'Agregar producto'}
              </button>
              <button type="button" className="button outline" onClick={resetFormulario}>
                Limpiar
              </button>
            </div>
          </form>
        </article>

        <article className="product-list card">
          <div className="list-header">
            <div>
              <h2>Productos</h2>
              <span>{productosFiltrados.length} elementos encontrados</span>
            </div>
            <label>
              Ordenar por
              <select value={orden} onChange={(event) => setOrden(event.target.value as 'nombre' | 'precio')}>
                <option value="nombre">Nombre</option>
                <option value="precio">Precio</option>
              </select>
            </label>
          </div>

          {productosFiltrados.length === 0 ? (
            <div className="empty-state">
              <p>No se encontraron productos con esos filtros.</p>
            </div>
          ) : (
            <div className="product-grid">
              {productosFiltrados.map((producto) => (
                <article key={producto.id} className="product-card">
                  {producto.imagen && <img src={producto.imagen} alt={producto.nombre} />}
                  <div className="product-content">
                    <div className="product-title-group">
                      <h3>{producto.nombre}</h3>
                      <span className="category-badge">{producto.categoria}</span>
                    </div>
                    <p>{producto.descripcion}</p>
                    <div className="product-meta">
                      <strong>${producto.precio.toFixed(0)}</strong>
                      <div className="product-actions">
                        <button type="button" className="action edit" onClick={() => handleEditar(producto)}>
                          Editar
                        </button>
                        <button type="button" className="action delete" onClick={() => handleEliminar(producto.id)}>
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </article>
      </section>
    </main>
  )
}

export default App
