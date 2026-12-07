const ModalConfirmar = ({ titulo, mensaje, textoConfirmar = 'Eliminar', alConfirmar, alCancelar, procesando }) => {
  return (
    <div className="fondo-modal" onClick={alCancelar}>
      {/* stopPropagation para que al dar clic dentro no se cierre */}
      <div className="caja-modal" onClick={(e) => e.stopPropagation()}>
        <h5 className="fw-bold">{titulo}</h5>
        <p className="texto-suave">{mensaje}</p>
        <div className="d-flex justify-content-end gap-2 mt-4">
          <button className="btn-borde" onClick={alCancelar} disabled={procesando}>
            Cancelar
          </button>
          <button className="btn btn-danger rounded-pill px-4" onClick={alConfirmar} disabled={procesando}>
            {procesando ? 'Eliminando...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalConfirmar
