const Cargando = ({ texto = 'Cargando...' }) => {
  return (
    <div className="estado" role="status">
      <div className="spinner-border mb-3"></div>
      <p className="mb-0">{texto}</p>
    </div>
  )
}

export default Cargando
