import Portada from './Portada'

const FilaCancion = ({ cancion, numero, sonando, alReproducir, alEditar, alEliminar }) => {
  return (
    <div className={`fila-cancion ${sonando ? 'sonando' : ''}`}>
      <span className="texto-suave ocultar-movil" style={{ width: 20 }}>
        {sonando ? <i className="bi bi-soundwave text-light"></i> : numero}
      </span>

      <div className="fila-portada">
        <Portada src={cancion.portada} alt={cancion.album} />
      </div>

      <div className="fila-info">
        <div className="fila-titulo">{cancion.titulo}</div>
        <small className="texto-suave">{cancion.artista}</small>
      </div>

      <span className="texto-suave ocultar-movil" style={{ width: '25%' }}>
        {cancion.album}
      </span>
      <span className="ocultar-movil">
        <span className="etiqueta">{cancion.genero}</span>
      </span>
      <span className="texto-suave ocultar-movil">{cancion.duracion}</span>

      <div className="d-flex gap-1">
        <button className="btn-icono" onClick={() => alReproducir(cancion)} title="Reproducir">
          <i className={`bi ${sonando ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
        </button>
        <button className="btn-icono" onClick={() => alEditar(cancion)} title="Editar">
          <i className="bi bi-pencil"></i>
        </button>
        <button className="btn-icono peligro" onClick={() => alEliminar(cancion)} title="Eliminar">
          <i className="bi bi-trash3"></i>
        </button>
      </div>
    </div>
  )
}

export default FilaCancion
