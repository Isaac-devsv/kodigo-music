import Portada from './Portada'

const TarjetaCancion = ({ cancion, sonando, enBiblioteca, alReproducir, alAgregar }) => {
  return (
    <article className={`tarjeta-cancion ${sonando ? 'sonando' : ''}`}>
      <div className="portada">
        <Portada src={cancion.portada} alt={cancion.album} />
        <button
          className="btn-play"
          onClick={() => alReproducir(cancion)}
          aria-label={sonando ? 'Pausar' : 'Reproducir'}
        >
          <i className={`bi ${sonando ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
        </button>
      </div>

      <h3 title={cancion.titulo}>{cancion.titulo}</h3>
      <p className="texto-suave">{cancion.artista}</p>

      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className="etiqueta">{cancion.genero}</span>

        {/* el boton de agregar solo aparece si le paso la funcion */}
        {alAgregar && (
          <button
            className="btn-icono"
            onClick={() => alAgregar(cancion)}
            disabled={enBiblioteca}
            title={enBiblioteca ? 'Ya está en tu biblioteca' : 'Agregar a mi biblioteca'}
          >
            <i className={`bi ${enBiblioteca ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
          </button>
        )}
      </div>
    </article>
  )
}

export default TarjetaCancion
