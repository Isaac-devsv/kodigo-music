import { useEffect } from 'react'

const iconos = {
  exito: 'bi-check-circle-fill',
  error: 'bi-x-circle-fill',
  info: 'bi-info-circle-fill',
}

// Una sola alerta, se quita sola despues de 3 segundos
const Alerta = ({ alerta, alCerrar }) => {
  useEffect(() => {
    const temporizador = setTimeout(() => alCerrar(alerta.id), 3000)
    // limpio el timeout si la alerta se cierra antes
    return () => clearTimeout(temporizador)
  }, [alerta.id, alCerrar])

  return (
    <div className={`alerta ${alerta.tipo}`} role="alert">
      <i className={`bi ${iconos[alerta.tipo]}`}></i>
      <span>{alerta.mensaje}</span>
      <button className="btn btn-sm text-secondary ms-auto" onClick={() => alCerrar(alerta.id)}>
        <i className="bi bi-x-lg"></i>
      </button>
    </div>
  )
}

const Alertas = ({ alertas, alCerrar }) => {
  return (
    <div className="contenedor-alertas">
      {alertas.map((alerta) => (
        <Alerta key={alerta.id} alerta={alerta} alCerrar={alCerrar} />
      ))}
    </div>
  )
}

export default Alertas
