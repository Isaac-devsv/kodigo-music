import { useEffect, useState } from 'react'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import TarjetaPublicacion from '../components/TarjetaPublicacion'
import Cargando from '../components/Cargando'
import MensajeEstado from '../components/MensajeEstado'
import { obtenerPublicaciones, obtenerUsuarios, mensajeError } from '../services/api'

const POR_PAGINA = 12

const Publicaciones = () => {
  const [publicaciones, setPublicaciones] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [filtroUsuario, setFiltroUsuario] = useState('')
  const [pagina, setPagina] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargarDatos = async () => {
    setCargando(true)
    setError('')
    try {
      const [datosPublicaciones, datosUsuarios] = await Promise.all([obtenerPublicaciones(), obtenerUsuarios()])
      setPublicaciones(datosPublicaciones)
      setUsuarios(datosUsuarios)
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarDatos()
  }, [])

  const buscarAutor = (idUsuario) => usuarios.find((usuario) => usuario.id === idUsuario)

  const filtradas = publicaciones.filter((publicacion) => {
    const coincideTexto =
      publicacion.title.toLowerCase().includes(busqueda.toLowerCase()) ||
      publicacion.body.toLowerCase().includes(busqueda.toLowerCase())
    const coincideUsuario = !filtroUsuario || publicacion.userId === Number(filtroUsuario)
    return coincideTexto && coincideUsuario
  })

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA))
  const visibles = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const cambiarPagina = (nueva) => {
    setPagina(nueva)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="container">
      <EncabezadoSeccion titulo="Publicaciones" subtitulo="Lo que la comunidad está compartiendo" />

      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <div className="buscador">
            <i className="bi bi-search"></i>
            <input
              type="text"
              className="form-control"
              placeholder="Buscar publicaciones..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value)
                setPagina(1) // al filtrar regreso a la primera pagina
              }}
              aria-label="Buscar publicaciones"
            />
          </div>
        </div>
        <div className="col-md-4">
          <select
            className="form-select rounded-pill"
            value={filtroUsuario}
            onChange={(e) => {
              setFiltroUsuario(e.target.value)
              setPagina(1)
            }}
            aria-label="Filtrar por usuario"
          >
            <option value="">Todos los usuarios</option>
            {usuarios.map((usuario) => (
              <option key={usuario.id} value={usuario.id}>{usuario.name}</option>
            ))}
          </select>
        </div>
      </div>

      {cargando && <Cargando texto="Cargando publicaciones..." />}

      {!cargando && error && (
        <MensajeEstado tipo="error" titulo="No se pudieron cargar las publicaciones" mensaje={error} alReintentar={cargarDatos} />
      )}

      {!cargando && !error && filtradas.length === 0 && (
        <MensajeEstado titulo="Sin resultados" mensaje="No hay publicaciones que coincidan con tu búsqueda." />
      )}

      {!cargando && !error && filtradas.length > 0 && (
        <>
          <p className="texto-suave">{filtradas.length} publicaciones</p>
          <div className="row g-3">
            {visibles.map((publicacion) => (
              <div key={publicacion.id} className="col-md-6 col-lg-4">
                <TarjetaPublicacion publicacion={publicacion} autor={buscarAutor(publicacion.userId)} />
              </div>
            ))}
          </div>

          <div className="paginacion">
            <button className="btn-borde" onClick={() => cambiarPagina(pagina - 1)} disabled={pagina === 1}>
              <i className="bi bi-chevron-left"></i>
            </button>
            <span className="texto-suave">Página {pagina} de {totalPaginas}</span>
            <button className="btn-borde" onClick={() => cambiarPagina(pagina + 1)} disabled={pagina === totalPaginas}>
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Publicaciones
