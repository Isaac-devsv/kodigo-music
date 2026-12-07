import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const enlaces = [
  { ruta: '/', texto: 'Inicio', icono: 'bi-house-door' },
  { ruta: '/explorar', texto: 'Explorar', icono: 'bi-search' },
  { ruta: '/biblioteca', texto: 'Biblioteca', icono: 'bi-collection-play' },
  { ruta: '/usuarios', texto: 'Usuarios', icono: 'bi-people' },
  { ruta: '/publicaciones', texto: 'Publicaciones', icono: 'bi-chat-square-text' },
]

const Navbar = ({ totalBiblioteca }) => {
  // en celular el menu se abre y se cierra con este estado
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)

  const listaEnlaces = enlaces.map((enlace) => (
    <NavLink
      key={enlace.ruta}
      to={enlace.ruta}
      end={enlace.ruta === '/'}
      className="nav-enlace"
      onClick={cerrarMenu}
    >
      <i className={`bi ${enlace.icono} me-2`}></i>
      {enlace.texto}
      {enlace.ruta === '/biblioteca' && totalBiblioteca > 0 && (
        <span className="badge rounded-pill bg-dark ms-2">{totalBiblioteca}</span>
      )}
    </NavLink>
  ))

  return (
    <header className="navbar-kodigo">
      <div className="container py-2">
        <div className="d-flex align-items-center justify-content-between">
          <Link to="/" className="marca" onClick={cerrarMenu}>
            <span className="marca-logo">
              <i className="bi bi-music-note-beamed"></i>
            </span>
            Kodigo <span className="texto-degradado">Music</span>
          </Link>

          <nav className="d-none d-lg-flex gap-1">{listaEnlaces}</nav>

          <button
            className="btn-menu d-lg-none"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label="Abrir menú"
          >
            <i className={`bi ${menuAbierto ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>

        {menuAbierto && <nav className="menu-movil d-lg-none">{listaEnlaces}</nav>}
      </div>
    </header>
  )
}

export default Navbar
