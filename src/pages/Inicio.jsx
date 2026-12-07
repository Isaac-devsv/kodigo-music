import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import TarjetaCancion from '../components/TarjetaCancion'
import Cargando from '../components/Cargando'
import MensajeEstado from '../components/MensajeEstado'
import { buscarCanciones, mensajeError } from '../services/api'

const generosRapidos = [
  { nombre: 'Pop', icono: 'bi-stars' },
  { nombre: 'Reggaeton', icono: 'bi-fire' },
  { nombre: 'Rock', icono: 'bi-lightning-charge' },
  { nombre: 'Salsa', icono: 'bi-music-note' },
  { nombre: 'Jazz', icono: 'bi-cup-hot' },
  { nombre: 'Electronic', icono: 'bi-soundwave' },
]

// artistas para armar la seccion de destacadas
const artistasDestacados = ['Bad Bunny', 'Taylor Swift', 'The Weeknd', 'Karol G', 'Dua Lipa', 'Sabrina Carpenter', 'Coldplay', 'Peso Pluma']

const Inicio = ({ biblioteca, cancionActual, reproduciendo, alReproducir, estaEnBiblioteca, alAgregar }) => {
  const [destacadas, setDestacadas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargarDestacadas = async () => {
    setCargando(true)
    setError('')
    try {
      // hago una busqueda por artista al mismo tiempo y tomo la primera cancion de cada uno
      const resultados = await Promise.all(artistasDestacados.map((artista) => buscarCanciones(artista, 1)))
      setDestacadas(resultados.flat())
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  // al entrar a la pagina pido las canciones destacadas
  useEffect(() => {
    cargarDestacadas()
  }, [])

  const totalGeneros = new Set(biblioteca.map((cancion) => cancion.genero)).size
  const estaSonando = (cancion) => reproduciendo && cancionActual?.id === cancion.id

  return (
    <div className="container">
      <section className="hero">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="etiqueta mb-3">Tu música, tu ritmo</span>
            <h1 className="mt-3">
              Escucha, descubre y <span className="texto-degradado">organiza</span> tu música
            </h1>
            <p className="texto-suave fs-5 mt-3 mb-4">
              Busca canciones, escucha vistas previas y arma tu propia biblioteca en Kodigo Music.
            </p>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/explorar" className="btn-kodigo">
                <i className="bi bi-search me-2"></i>Explorar música
              </Link>
              <Link to="/biblioteca" className="btn-borde">
                Mi biblioteca
              </Link>
            </div>
          </div>
          <div className="col-lg-4 d-none d-lg-flex justify-content-center">
            <div className="hero-ondas">
              {[...Array(12)].map((_, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.1}s` }}></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="row g-3 mt-2">
        <div className="col-6 col-md-3">
          <div className="dato">
            <strong>{biblioteca.length}</strong>
            <span className="texto-suave">Canciones guardadas</span>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dato">
            <strong>{totalGeneros}</strong>
            <span className="texto-suave">Géneros en tu biblioteca</span>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dato">
            <strong>10</strong>
            <span className="texto-suave">Usuarios en la comunidad</span>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dato">
            <strong>30s</strong>
            <span className="texto-suave">Vista previa por canción</span>
          </div>
        </div>
      </div>

      <EncabezadoSeccion titulo="Explora por género" subtitulo="Encuentra algo nuevo para escuchar" />
      <div className="d-flex flex-wrap gap-2">
        {generosRapidos.map((genero) => (
          <Link key={genero.nombre} to={`/explorar?q=${genero.nombre}`} className="btn-borde">
            <i className={`bi ${genero.icono} me-2`}></i>
            {genero.nombre}
          </Link>
        ))}
      </div>

      <EncabezadoSeccion titulo="Destacadas" subtitulo="Lo más escuchado ahora mismo">
        <Link to="/explorar" className="btn-borde btn-sm">Ver más</Link>
      </EncabezadoSeccion>

      {cargando && <Cargando texto="Cargando canciones destacadas..." />}

      {!cargando && error && (
        <MensajeEstado tipo="error" titulo="No se pudieron cargar las canciones" mensaje={error} alReintentar={cargarDestacadas} />
      )}

      {!cargando && !error && (
        <div className="row g-3">
          {destacadas.map((cancion) => (
            <div key={cancion.id} className="col-6 col-md-4 col-lg-3">
              <TarjetaCancion
                cancion={cancion}
                sonando={estaSonando(cancion)}
                enBiblioteca={estaEnBiblioteca(cancion)}
                alReproducir={(c) => alReproducir(c, destacadas)}
                alAgregar={alAgregar}
              />
            </div>
          ))}
        </div>
      )}

      <EncabezadoSeccion titulo="Agregadas recientemente" subtitulo="Lo último en tu biblioteca">
        <Link to="/biblioteca" className="btn-borde btn-sm">Ir a biblioteca</Link>
      </EncabezadoSeccion>

      {biblioteca.length === 0 ? (
        <MensajeEstado titulo="Tu biblioteca está vacía" mensaje="Agrega canciones desde Explorar o con el formulario." />
      ) : (
        <div className="row g-3">
          {biblioteca.slice(0, 4).map((cancion) => (
            <div key={cancion.id} className="col-6 col-md-4 col-lg-3">
              <TarjetaCancion
                cancion={cancion}
                sonando={estaSonando(cancion)}
                alReproducir={(c) => alReproducir(c, biblioteca)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Inicio
