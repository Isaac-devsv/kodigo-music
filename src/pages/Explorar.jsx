import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import TarjetaCancion from '../components/TarjetaCancion'
import Cargando from '../components/Cargando'
import MensajeEstado from '../components/MensajeEstado'
import { buscarCanciones, mensajeError } from '../services/api'

const sugerencias = ['Bad Bunny', 'Taylor Swift', 'Coldplay', 'Shakira', 'Daft Punk', 'Queen']

const Explorar = ({ cancionActual, reproduciendo, alReproducir, estaEnBiblioteca, alAgregar }) => {
  // el termino de busqueda vive en la URL (?q=...), asi se puede compartir el link
  const [parametros, setParametros] = useSearchParams()
  const termino = parametros.get('q') || 'Bad Bunny'

  const [texto, setTexto] = useState(termino)
  const [canciones, setCanciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [errorBusqueda, setErrorBusqueda] = useState('')

  const cargarCanciones = async (busqueda) => {
    setCargando(true)
    setError('')
    try {
      const resultado = await buscarCanciones(busqueda)
      setCanciones(resultado)
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  // se vuelve a buscar cada vez que cambia el termino de la URL
  useEffect(() => {
    setTexto(termino)
    cargarCanciones(termino)
  }, [termino])

  const manejarBusqueda = (e) => {
    e.preventDefault()
    // no dejo buscar con el campo vacio
    if (!texto.trim()) {
      setErrorBusqueda('Escribe el nombre de una canción o artista')
      return
    }
    if (texto.trim().length < 2) {
      setErrorBusqueda('Escribe al menos 2 letras')
      return
    }
    setErrorBusqueda('')
    setParametros({ q: texto.trim() })
  }

  const estaSonando = (cancion) => reproduciendo && cancionActual?.id === cancion.id

  return (
    <div className="container">
      <EncabezadoSeccion titulo="Explorar" subtitulo="Busca entre millones de canciones" />

      <form onSubmit={manejarBusqueda} className="mb-3" noValidate>
        <div className="row g-2">
          <div className="col-md-9">
            <div className="buscador">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className={`form-control ${errorBusqueda ? 'is-invalid' : ''}`}
                placeholder="Canción, artista o álbum..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                aria-label="Buscar canciones"
              />
            </div>
            {errorBusqueda && <small className="text-danger ms-3">{errorBusqueda}</small>}
          </div>
          <div className="col-md-3 d-grid">
            <button type="submit" className="btn-kodigo" disabled={cargando}>
              Buscar
            </button>
          </div>
        </div>
      </form>

      <div className="d-flex flex-wrap gap-2 mb-4">
        <span className="texto-suave small align-self-center me-1">Prueba con:</span>
        {sugerencias.map((sugerencia) => (
          <button key={sugerencia} className="btn-borde btn-sm" onClick={() => setParametros({ q: sugerencia })}>
            {sugerencia}
          </button>
        ))}
      </div>

      {cargando && <Cargando texto={`Buscando "${termino}"...`} />}

      {!cargando && error && (
        <MensajeEstado tipo="error" titulo="Algo salió mal" mensaje={error} alReintentar={() => cargarCanciones(termino)} />
      )}

      {!cargando && !error && canciones.length === 0 && (
        <MensajeEstado titulo="Sin resultados" mensaje={`No encontramos canciones para "${termino}". Prueba con otra búsqueda.`} />
      )}

      {!cargando && !error && canciones.length > 0 && (
        <>
          <p className="texto-suave">
            {canciones.length} resultados para <strong className="text-light">"{termino}"</strong>
          </p>
          <div className="row g-3">
            {canciones.map((cancion) => (
              <div key={cancion.id} className="col-6 col-md-4 col-lg-3 col-xl-2">
                <TarjetaCancion
                  cancion={cancion}
                  sonando={estaSonando(cancion)}
                  enBiblioteca={estaEnBiblioteca(cancion)}
                  alReproducir={(c) => alReproducir(c, canciones)}
                  alAgregar={alAgregar}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Explorar
