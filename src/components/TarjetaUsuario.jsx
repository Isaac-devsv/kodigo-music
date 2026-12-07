import { Link } from 'react-router-dom'
import Avatar from './Avatar'

const TarjetaUsuario = ({ usuario }) => {
  return (
    <Link to={`/usuarios/${usuario.id}`} className="tarjeta-usuario">
      <div className="d-flex align-items-center gap-3 mb-3">
        <Avatar nombre={usuario.name} id={usuario.id} />
        <div className="text-truncate">
          <h3 className="fs-6 fw-semibold mb-0 text-truncate">{usuario.name}</h3>
          <small className="texto-suave">@{usuario.username.toLowerCase()}</small>
        </div>
      </div>
      <div className="dato-usuario">
        <i className="bi bi-envelope"></i>
        <span className="text-truncate">{usuario.email.toLowerCase()}</span>
      </div>
      <div className="dato-usuario">
        <i className="bi bi-geo-alt"></i>
        <span>{usuario.address.city}</span>
      </div>
      <span className="d-inline-block mt-2 small">
        Ver perfil <i className="bi bi-arrow-right"></i>
      </span>
    </Link>
  )
}

export default TarjetaUsuario
