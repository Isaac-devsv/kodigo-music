// Titulo reutilizable para cada seccion o pagina
const EncabezadoSeccion = ({ titulo, subtitulo, children }) => {
  return (
    <div className="encabezado d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
      <div>
        <h2>{titulo}</h2>
        {subtitulo && <p className="texto-suave mb-0">{subtitulo}</p>}
      </div>
      {/* children: botones o filtros que se ponen a la derecha */}
      {children && <div className="d-flex gap-2 flex-wrap">{children}</div>}
    </div>
  )
}

export default EncabezadoSeccion
