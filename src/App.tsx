import './App.css'

import { 
  usePan 
} from './hooks/usePan'
import { 
  HeaderPan,
  SummaryPan,
  FormPan,
  ListPan
} from './components/components.index'

function App() {
  const {
    // Formulario
    nombre, setNombre,
    descripcion, setDescripcion,
    precio, setPrecio,
    categoria, setCategoria,
    imagen, setImagen,
    editId,
    error,

    // Filtros
    busqueda, setBusqueda,
    filtroCategoria, setFiltroCategoria,
    orden, setOrden,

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
  } = usePan()

  return (
    <main className="App">
      <HeaderPan onResetData={handleResetData} />

      <SummaryPan
        totalProductos={totalProductos}
        precioPromedio={precioPromedio}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        filtroCategoria={filtroCategoria}
        onFiltroCategoriaChange={setFiltroCategoria}
      />

      <section className="main-grid">
        <FormPan
          nombre={nombre}
          descripcion={descripcion}
          precio={precio}
          categoria={categoria}
          imagen={imagen}
          editId={editId}
          error={error}
          onNombreChange={setNombre}
          onDescripcionChange={setDescripcion}
          onPrecioChange={setPrecio}
          onCategoriaChange={setCategoria}
          onImagenChange={setImagen}
          onSubmit={handleSubmit}
          onReset={resetFormulario}
        />

        <ListPan
          productos={productosFiltrados}
          orden={orden}
          onOrdenChange={setOrden}
          onEditar={handleEditar}
          onEliminar={handleEliminar}
        />
      </section>
    </main>
  )
}

export default App