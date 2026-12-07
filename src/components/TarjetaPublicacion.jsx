import { Link } from 'react-router-dom'
import Avatar from './Avatar'

const TarjetaPublicacion = ({ publicacion, autor, alEditar, alEliminar }) => {
  return (
    <article className="tarjeta-publicacion d-flex flex-column">
      {/* el autor solo se muestra en la pagina de publicaciones */}
      {autor && (
        <Link to={`/usuarios/${autor.id}`} className="d-flex align-items-center gap-2 mb-3 text-light">
          <Avatar nombre={autor.name} id={autor.id} />
          <div>
            <div className="fw-semibold small">{autor.name}</div>
            <small className="texto-suave">@{autor.username.toLowerCase()}</small>
          </div>
        </Link>
      )}

      <h3>{publicacion.title}</h3>
      <p className="flex-grow-1">{publicacion.body}</p>

      {(alEditar || alEliminar) && (
        <div className="d-flex justify-content-end gap-1 mt-3">
          <button className="btn-icono" onClick={() => alEditar(publicacion)} title="Editar">
            <i className="bi bi-pencil"></i>
          </button>
          <button className="btn-icono peligro" onClick={() => alEliminar(publicacion)} title="Eliminar">
            <i className="bi bi-trash3"></i>
          </button>
        </div>
      )}
    </article>
  )
}

export default TarjetaPublicacion
