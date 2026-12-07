const Footer = () => {
  const anio = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>
          <i className="bi bi-music-note-beamed me-2"></i>
          Kodigo Music © {anio}
        </span>
        <span>Hecho con React por Isaac Flores</span>
      </div>
    </footer>
  )
}

export default Footer
