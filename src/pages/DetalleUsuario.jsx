import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import Cargando from '../components/Cargando'
import MensajeEstado from '../components/MensajeEstado'
import EncabezadoSeccion from '../components/EncabezadoSeccion'
import TarjetaPublicacion from '../components/TarjetaPublicacion'
import FormularioPublicacion from '../components/FormularioPublicacion'
import ModalConfirmar from '../components/ModalConfirmar'
import {
  obtenerUsuario,
  obtenerPublicacionesDeUsuario,
  crearPublicacion,
  editarPublicacion,
  eliminarPublicacion,
  mensajeError,
} from '../services/api'

const DetalleUsuario = ({ mostrarAlerta }) => {
  const { id } = useParams()

  const [usuario, setUsuario] = useState(null)
  const [publicaciones, setPublicaciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [eliminando, setEliminando] = useState(false)
  const [publicacionEditar, setPublicacionEditar] = useState(null)
  const [publicacionEliminar, setPublicacionEliminar] = useState(null)

  const cargarDatos = async () => {
    setCargando(true)
    setError('')
    try {
      // pido el usuario y sus publicaciones al mismo tiempo
      const [datosUsuario, datosPublicaciones] = await Promise.all([
        obtenerUsuario(id),
        obtenerPublicacionesDeUsuario(id),
      ])
      setUsuario(datosUsuario)
      setPublicaciones(datosPublicaciones)
    } catch (err) {
      setError(err.message.includes('404') ? 'Este usuario no existe.' : mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  // se vuelve a cargar si cambia el id de la URL
  useEffect(() => {
    cargarDatos()
    setPublicacionEditar(null)
  }, [id])

  // POST o PUT segun si estoy editando
  const guardarPublicacion = async (datos) => {
    setGuardando(true)
    try {
      if (publicacionEditar) {
        // JSONPlaceholder solo tiene las publicaciones 1 a 100,
        // las que creo yo (id mayor a 100) solo las actualizo en el estado
        let actualizada = { ...publicacionEditar, ...datos }
        if (publicacionEditar.id <= 100) {
          actualizada = await editarPublicacion(publicacionEditar.id, { ...actualizada, userId: Number(id) })
        }
        setPublicaciones(publicaciones.map((p) => (p.id === publicacionEditar.id ? actualizada : p)))
        setPublicacionEditar(null)
        mostrarAlerta('Publicación actualizada')
      } else {
        const nueva = await crearPublicacion({ ...datos, userId: Number(id) })
        // la API siempre devuelve id 101, le pongo uno unico para que no se repitan las keys
        nueva.id = Date.now()
        setPublicaciones([nueva, ...publicaciones])
        mostrarAlerta('Publicación creada')
      }
      return true
    } catch (err) {
      mostrarAlerta(mensajeError(err), 'error')
      return false
    } finally {
      setGuardando(false)
    }
  }

  const confirmarEliminar = async () => {
    setEliminando(true)
    try {
      if (publicacionEliminar.id <= 100) {
        await eliminarPublicacion(publicacionEliminar.id)
      }
      setPublicaciones(publicaciones.filter((p) => p.id !== publicacionEliminar.id))
      if (publicacionEditar?.id === publicacionEliminar.id) setPublicacionEditar(null)
      mostrarAlerta('Publicación eliminada')
    } catch (err) {
      mostrarAlerta(mensajeError(err), 'error')
    } finally {
      setEliminando(false)
      setPublicacionEliminar(null)
    }
  }

  const empezarEdicion = (publicacion) => {
    setPublicacionEditar(publicacion)
    document.getElementById('formulario-publicacion')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (cargando) {
    return (
      <div className="container">
        <Cargando texto="Cargando perfil..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <MensajeEstado tipo="error" titulo="No se pudo cargar el perfil" mensaje={error} alReintentar={cargarDatos} />
        <div className="text-center">
          <Link to="/usuarios">
            <i className="bi bi-arrow-left me-1"></i>Volver a usuarios
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/usuarios" className="d-inline-block mt-4 texto-suave">
        <i className="bi bi-arrow-left me-1"></i>Volver a usuarios
      </Link>

      <section className="panel mt-3">
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
          <Avatar nombre={usuario.name} id={usuario.id} grande />
          <div className="flex-grow-1">
            <h2 className="fw-bold mb-0">{usuario.name}</h2>
            <p className="texto-suave mb-3">@{usuario.username.toLowerCase()}</p>
            <div className="row">
              <div className="col-md-6">
                <div className="dato-usuario"><i className="bi bi-envelope"></i>{usuario.email.toLowerCase()}</div>
                <div className="dato-usuario"><i className="bi bi-telephone"></i>{usuario.phone}</div>
              </div>
              <div className="col-md-6">
                <div className="dato-usuario"><i className="bi bi-geo-alt"></i>{usuario.address.street}, {usuario.address.city}</div>
                <div className="dato-usuario"><i className="bi bi-briefcase"></i>{usuario.company.name}</div>
              </div>
            </div>
          </div>
          <div className="text-md-center">
            <strong className="fs-2 d-block">{publicaciones.length}</strong>
            <span className="texto-suave">publicaciones</span>
          </div>
        </div>
      </section>

      <EncabezadoSeccion titulo="Publicaciones" subtitulo={`Lo que ha compartido ${usuario.name.split(' ')[0]}`} />

      <div className="row g-4">
        <div className="col-lg-4 order-lg-2" id="formulario-publicacion">
          <FormularioPublicacion
            key={publicacionEditar ? publicacionEditar.id : 'nueva'}
            publicacionEditar={publicacionEditar}
            alGuardar={guardarPublicacion}
            alCancelar={() => setPublicacionEditar(null)}
            guardando={guardando}
          />
        </div>

        <div className="col-lg-8 order-lg-1">
          {publicaciones.length === 0 ? (
            <MensajeEstado titulo="Sin publicaciones" mensaje="Este usuario todavía no ha publicado nada." />
          ) : (
            <div className="row g-3">
              {publicaciones.map((publicacion) => (
                <div key={publicacion.id} className="col-md-6">
                  <TarjetaPublicacion
                    publicacion={publicacion}
                    alEditar={empezarEdicion}
                    alEliminar={setPublicacionEliminar}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {publicacionEliminar && (
        <ModalConfirmar
          titulo="¿Eliminar publicación?"
          mensaje="Esta acción no se puede deshacer."
          alConfirmar={confirmarEliminar}
          alCancelar={() => setPublicacionEliminar(null)}
          procesando={eliminando}
        />
      )}
    </div>
  )
}

export default DetalleUsuario
