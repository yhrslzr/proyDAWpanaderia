import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import type { 
  Product
} from '../interfaces/interfaces.index'

import type { 
  Category
 } from '../types/types.index'

// ─── Constants ────────────────────────────────────────────────────────────────

export const CATEGORY_OPTIONS: Category[] = ['Pan', 'Pastel', 'Bebida', 'Galleta']

const STORAGE_KEY = 'panaderia-productos'

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    nombre: 'Baguette artesanal',
    descripcion: 'Pan crujiente con miga suave y corteza dorada.',
    precio: 2400,
    categoria: 'Pan',
    imagen: 'https://tse1.explicit.bing.net/th/id/OIP.Yjq5cOq05zfurOiSEvEnywHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'p2',
    nombre: 'Medialuna glaseada',
    descripcion: 'Dulce y tierna, ideal para el desayuno.',
    precio: 1800,
    categoria: 'Pastel',
    imagen: 'https://imag.bonviveur.com/presentacion-final-del-glaseado-perfecto-blanco-de-croissants.jpg',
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
    imagen: 'https://uploads.candelaestereo.com/1/2021/10/receta-de-galletas-de-avena-deliciosas-y-nutritivas-destacada.jpg',
  },
]

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function usePan() {
  // ── Estado de la lista de productos ───────────────────────────────────────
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

  // ── Estado del formulario ─────────────────────────────────────────────────
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precio, setPrecio] = useState('')
  const [categoria, setCategoria] = useState<Category>('Pan')
  const [imagen, setImagen] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [error, setError] = useState('')

  // ── Estado de búsqueda y filtros ──────────────────────────────────────────
  const [busqueda, setBusqueda] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState<'Todas' | Category>('Todas')
  const [orden, setOrden] = useState<'nombre' | 'precio'>('nombre')

  // ── Persistencia en localStorage ──────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos))
  }, [productos])

  // ── Productos filtrados y ordenados ───────────────────────────────────────
  const productosFiltrados = useMemo(() => {
    return productos
      .filter((producto) => {
        const nombreMatch = producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
        const descripcionMatch = producto.descripcion.toLowerCase().includes(busqueda.toLowerCase())
        const categoriaMatch = filtroCategoria === 'Todas' || producto.categoria === filtroCategoria
        return (nombreMatch || descripcionMatch) && categoriaMatch
      })
      .sort((a, b) => {
        if (orden === 'precio') return a.precio - b.precio
        return a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' })
      })
  }, [productos, busqueda, filtroCategoria, orden])

  // ── Estadísticas derivadas ────────────────────────────────────────────────
  const totalProductos = productos.length
  const precioPromedio =
    totalProductos > 0
      ? productos.reduce((sum, item) => sum + item.precio, 0) / totalProductos
      : 0

  // ── Helpers del formulario ────────────────────────────────────────────────
  function resetFormulario() {
    setNombre('')
    setDescripcion('')
    setPrecio('')
    setCategoria('Pan')
    setImagen('')
    setEditId(null)
    setError('')
  }

  function validarFormulario(): string {
    if (!nombre.trim()) return 'El nombre es obligatorio.'
    const valorPrecio = Number(precio)
    if (Number.isNaN(valorPrecio) || valorPrecio <= 0)
      return 'El precio debe ser un número mayor que 0.'
    if (!categoria) return 'La categoría es obligatoria.'
    return ''
  }

  // ── Manejadores de eventos ────────────────────────────────────────────────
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

    setProductos((prev) =>
      editId
        ? prev.map((item) => (item.id === editId ? nuevoProducto : item))
        : [nuevoProducto, ...prev],
    )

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
      if (editId === id) resetFormulario()
    }
  }

  function handleResetData() {
    if (window.confirm('Restablecer la lista de productos de muestra eliminará los cambios actuales.')) {
      setProductos(SAMPLE_PRODUCTS)
      resetFormulario()
    }
  }

  // ── Return ────────────────────────────────────────────────────────────────
  return {
    // Estado del formulario
    nombre,
    setNombre,
    descripcion,
    setDescripcion,
    precio,
    setPrecio,
    categoria,
    setCategoria,
    imagen,
    setImagen,
    editId,
    error,

    // Estado de filtros
    busqueda,
    setBusqueda,
    filtroCategoria,
    setFiltroCategoria,
    orden,
    setOrden,

    // Datos derivados
    productosFiltrados,
    totalProductos,
    precioPromedio,

    // Handlers
    handleSubmit,
    handleEditar,
    handleEliminar,
    handleResetData,
    resetFormulario,
  }
}