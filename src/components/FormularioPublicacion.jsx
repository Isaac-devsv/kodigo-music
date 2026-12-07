import { useEffect, useState } from 'react'

const validar = (datos) => {
  const errores = {}

  if (!datos.title.trim()) {
    errores.title = 'El título es obligatorio'
  } else if (datos.title.trim().length < 5) {
    errores.title = 'El título debe tener al menos 5 caracteres'
  }

  if (!datos.body.trim()) {
    errores.body = 'El contenido es obligatorio'
  } else if (datos.body.trim().length < 10) {
    errores.body = 'Escribe al menos 10 caracteres'
  }

  return errores
}

const FormularioPublicacion = ({ publicacionEditar, alGuardar, alCancelar, guardando }) => {
  const [datos, setDatos] = useState({ title: '', body: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    if (publicacionEditar) {
      setDatos({ title: publicacionEditar.title, body: publicacionEditar.body })
    } else {
      setDatos({ title: '', body: '' })
    }
    setErrores({})
    setEnviado(false)
  }, [publicacionEditar])

  const manejarCambio = (e) => {
    const nuevosDatos = { ...datos, [e.target.name]: e.target.value }
    setDatos(nuevosDatos)
    if (enviado) setErrores(validar(nuevosDatos))
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()
    setEnviado(true)
    const erroresEncontrados = validar(datos)
    setErrores(erroresEncontrados)

    if (Object.keys(erroresEncontrados).length > 0) return

    const guardo = await alGuardar({ title: datos.title.trim(), body: datos.body.trim() })

    // solo limpio el formulario si se guardo bien
    if (guardo && !publicacionEditar) {
      setDatos({ title: '', body: '' })
      setEnviado(false)
    }
  }

  return (
    <form className="panel" onSubmit={manejarEnvio} noValidate>
      <h5 className="fw-bold mb-3">
        {publicacionEditar ? 'Editar publicación' : 'Nueva publicación'}
      </h5>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Título *</label>
        <input
          id="title"
          name="title"
          className={`form-control ${errores.title ? 'is-invalid' : ''}`}
          placeholder="Ej: Mi top 5 de canciones de este mes"
          value={datos.title}
          onChange={manejarCambio}
          maxLength={100}
        />
        <div className="invalid-feedback">{errores.title}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Contenido *</label>
        <textarea
          id="body"
          name="body"
          rows="4"
          className={`form-control ${errores.body ? 'is-invalid' : ''}`}
          placeholder="¿Qué estás escuchando?"
          value={datos.body}
          onChange={manejarCambio}
          maxLength={500}
        ></textarea>
        <div className="invalid-feedback">{errores.body}</div>
        <small className="texto-suave">{datos.body.length}/500</small>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn-kodigo flex-fill" disabled={guardando}>
          {guardando && <span className="spinner-border spinner-border-sm me-2 text-dark"></span>}
          {publicacionEditar ? 'Guardar cambios' : 'Publicar'}
        </button>
        {publicacionEditar && (
          <button type="button" className="btn-borde" onClick={alCancelar} disabled={guardando}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default FormularioPublicacion
