import { useEffect, useState } from 'react'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import TarjetaUsuario from '../components/TarjetaUsuario'
import Cargando from '../components/Cargando'
import MensajeEstado from '../components/MensajeEstado'
import { obtenerUsuarios, mensajeError } from '../services/api'

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargarUsuarios = async () => {
    setCargando(true)
    setError('')
    try {
      const datos = await obtenerUsuarios()
      setUsuarios(datos)
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  const usuariosFiltrados = usuarios.filter((usuario) => {
    const texto = busqueda.toLowerCase()
    return (
      usuario.name.toLowerCase().includes(texto) ||
      usuario.username.toLowerCase().includes(texto) ||
      usuario.address.city.toLowerCase().includes(texto)
    )
  })

  return (
    <div className="container">
      <EncabezadoSeccion titulo="Usuarios" subtitulo="Conoce a la comunidad de Kodigo Music">
        <div className="buscador">
          <i className="bi bi-search"></i>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar usuario o ciudad..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar usuario"
          />
        </div>
      </EncabezadoSeccion>

      {cargando && <Cargando texto="Cargando usuarios..." />}

      {!cargando && error && (
        <MensajeEstado tipo="error" titulo="No se pudieron cargar los usuarios" mensaje={error} alReintentar={cargarUsuarios} />
      )}

      {!cargando && !error && usuariosFiltrados.length === 0 && (
        <MensajeEstado titulo="Sin resultados" mensaje="No hay usuarios que coincidan con tu búsqueda." />
      )}

      {!cargando && !error && (
        <div className="row g-3">
          {usuariosFiltrados.map((usuario) => (
            <div key={usuario.id} className="col-sm-6 col-lg-4 col-xl-3">
              <TarjetaUsuario usuario={usuario} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Usuarios
