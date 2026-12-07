import { Link } from 'react-router-dom'

const NoEncontrado = () => {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 fw-bold texto-degradado mt-5">404</h1>
      <h4>Esta página no existe</h4>
      <p className="texto-suave">Parece que la canción que buscas se perdió.</p>
      <Link to="/" className="btn-kodigo mt-2 d-inline-block">
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoEncontrado
