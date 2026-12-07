import { useState } from 'react'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import FilaCancion from '../components/FilaCancion'
import FormularioCancion from '../components/FormularioCancion'
import MensajeEstado from '../components/MensajeEstado'
import ModalConfirmar from '../components/ModalConfirmar'

const Biblioteca = ({ biblioteca, cancionActual, reproduciendo, alReproducir, alAgregar, alEditar, alEliminar }) => {
  const [busqueda, setBusqueda] = useState('')
  const [filtroGenero, setFiltroGenero] = useState('Todos')
  const [cancionEditar, setCancionEditar] = useState(null)
  const [cancionEliminar, setCancionEliminar] = useState(null)

  // generos que hay en la biblioteca para el filtro
  const generosDisponibles = ['Todos', ...new Set(biblioteca.map((cancion) => cancion.genero))]

  const cancionesFiltradas = biblioteca.filter((cancion) => {
    const texto = busqueda.toLowerCase()
    const coincideTexto =
      cancion.titulo.toLowerCase().includes(texto) ||
      cancion.artista.toLowerCase().includes(texto) ||
      cancion.album.toLowerCase().includes(texto)
    const coincideGenero = filtroGenero === 'Todos' || cancion.genero === filtroGenero
    return coincideTexto && coincideGenero
  })

  const guardarCancion = (datos) => {
    if (cancionEditar) {
      alEditar(cancionEditar.id, datos)
      setCancionEditar(null)
      return true
    }
    return alAgregar(datos)
  }

  const empezarEdicion = (cancion) => {
    setCancionEditar(cancion)
    // subo al formulario para que se vea en celular
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const confirmarEliminar = () => {
    alEliminar(cancionEliminar.id)
    if (cancionEditar && cancionEditar.id === cancionEliminar.id) setCancionEditar(null)
    setCancionEliminar(null)
  }

  return (
    <div className="container">
      <EncabezadoSeccion
        titulo="Mi biblioteca"
        subtitulo={`${biblioteca.length} ${biblioteca.length === 1 ? 'canción guardada' : 'canciones guardadas'}`}
      />

      <div className="row g-4">
        <div className="col-lg-4 order-lg-2">
          <div className="position-sticky" style={{ top: 90 }}>
            <FormularioCancion
              key={cancionEditar ? cancionEditar.id : 'nueva'}
              cancionEditar={cancionEditar}
              alGuardar={guardarCancion}
              alCancelar={() => setCancionEditar(null)}
            />
          </div>
        </div>

        <div className="col-lg-8 order-lg-1">
          <div className="row g-2 mb-3">
            <div className="col-md-8">
              <div className="buscador">
                <i className="bi bi-search"></i>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar en mi biblioteca..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  aria-label="Buscar en biblioteca"
                />
              </div>
            </div>
            <div className="col-md-4">
              <select
                className="form-select rounded-pill"
                value={filtroGenero}
                onChange={(e) => setFiltroGenero(e.target.value)}
                aria-label="Filtrar por género"
              >
                {generosDisponibles.map((genero) => (
                  <option key={genero} value={genero}>{genero}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="panel p-2">
            {biblioteca.length === 0 && (
              <MensajeEstado titulo="Tu biblioteca está vacía" mensaje="Usa el formulario o agrega canciones desde Explorar." />
            )}

            {biblioteca.length > 0 && cancionesFiltradas.length === 0 && (
              <MensajeEstado titulo="Sin coincidencias" mensaje="Ninguna canción coincide con tu búsqueda." />
            )}

            {cancionesFiltradas.map((cancion, indice) => (
              <FilaCancion
                key={cancion.id}
                cancion={cancion}
                numero={indice + 1}
                sonando={reproduciendo && cancionActual?.id === cancion.id}
                alReproducir={(c) => alReproducir(c, cancionesFiltradas)}
                alEditar={empezarEdicion}
                alEliminar={setCancionEliminar}
              />
            ))}
          </div>
          <small className="texto-suave d-block mt-2">
            <i className="bi bi-info-circle me-1"></i>
            Las canciones que agregas a mano no tienen vista previa de audio.
          </small>
        </div>
      </div>

      {cancionEliminar && (
        <ModalConfirmar
          titulo="¿Eliminar canción?"
          mensaje={`Se quitará "${cancionEliminar.titulo}" de tu biblioteca.`}
          alConfirmar={confirmarEliminar}
          alCancelar={() => setCancionEliminar(null)}
        />
      )}
    </div>
  )
}

export default Biblioteca
