// Sirve para errores y para cuando no hay resultados
const MensajeEstado = ({ tipo = 'vacio', titulo, mensaje, alReintentar }) => {
  const icono = tipo === 'error' ? 'bi-exclamation-triangle' : 'bi-music-note-list'

  return (
    <div className={`estado ${tipo}`}>
      <i className={`bi ${icono}`}></i>
      <h5 className="text-light">{titulo}</h5>
      {mensaje && <p>{mensaje}</p>}
      {alReintentar && (
        <button className="btn-borde mt-2" onClick={alReintentar}>
          <i className="bi bi-arrow-clockwise me-2"></i>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default MensajeEstado
