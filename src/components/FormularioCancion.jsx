import { useState } from 'react'
import { generos } from '../data/canciones'

const formularioVacio = {
  titulo: '',
  artista: '',
  album: '',
  genero: '',
  duracion: '',
  portada: '',
}

// Revisa cada campo y devuelve un objeto con los errores encontrados
const validar = (datos) => {
  const errores = {}

  if (!datos.titulo.trim()) {
    errores.titulo = 'El título es obligatorio'
  } else if (datos.titulo.trim().length < 2) {
    errores.titulo = 'El título debe tener al menos 2 caracteres'
  }

  if (!datos.artista.trim()) {
    errores.artista = 'El artista es obligatorio'
  } else if (datos.artista.trim().length < 2) {
    errores.artista = 'El artista debe tener al menos 2 caracteres'
  }

  if (!datos.album.trim()) {
    errores.album = 'El álbum es obligatorio'
  }

  if (!datos.genero) {
    errores.genero = 'Selecciona un género'
  }

  // formato minutos:segundos, ejemplo 3:45
  const formatoDuracion = /^\d{1,2}:[0-5]\d$/
  if (!datos.duracion.trim()) {
    errores.duracion = 'La duración es obligatoria'
  } else if (!formatoDuracion.test(datos.duracion.trim())) {
    errores.duracion = 'Usa el formato mm:ss (ejemplo 3:45)'
  } else if (datos.duracion.trim() === '0:00' || datos.duracion.trim() === '00:00') {
    errores.duracion = 'La duración no puede ser 0:00'
  }

  // la portada es opcional, pero si la escriben tiene que ser un link valido
  if (datos.portada.trim() && !/^https?:\/\/.+\..+/.test(datos.portada.trim())) {
    errores.portada = 'Escribe una URL válida (debe empezar con http:// o https://)'
  }

  return errores
}

const FormularioCancion = ({ cancionEditar, alGuardar, alCancelar }) => {
  // si me mandan una cancion para editar, el formulario empieza con sus datos
  // (en Biblioteca le pongo un key distinto para que se reinicie al cambiar de cancion)
  const [datos, setDatos] = useState(
    cancionEditar
      ? {
          titulo: cancionEditar.titulo,
          artista: cancionEditar.artista,
          album: cancionEditar.album,
          genero: cancionEditar.genero,
          duracion: cancionEditar.duracion,
          portada: cancionEditar.portada || '',
        }
      : formularioVacio
  )
  const [errores, setErrores] = useState({})
  const [tocados, setTocados] = useState({})

  const manejarCambio = (e) => {
    const { name, value } = e.target
    const nuevosDatos = { ...datos, [name]: value }
    setDatos(nuevosDatos)

    // si el campo ya fue tocado, valido mientras escribe
    if (tocados[name]) {
      setErrores(validar(nuevosDatos))
    }
  }

  const manejarBlur = (e) => {
    setTocados({ ...tocados, [e.target.name]: true })
    setErrores(validar(datos))
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    const erroresEncontrados = validar(datos)
    setErrores(erroresEncontrados)
    setTocados({ titulo: true, artista: true, album: true, genero: true, duracion: true, portada: true })

    // si hay algun error no se envia
    if (Object.keys(erroresEncontrados).length > 0) return

    // quito espacios de mas antes de guardar
    const guardo = alGuardar({
      titulo: datos.titulo.trim(),
      artista: datos.artista.trim(),
      album: datos.album.trim(),
      genero: datos.genero,
      duracion: datos.duracion.trim(),
      portada: datos.portada.trim(),
    })

    // si no se guardo (por ejemplo, cancion repetida) dejo los datos
    if (guardo !== false && !cancionEditar) {
      setDatos(formularioVacio)
      setTocados({})
    }
  }

  // clase de bootstrap para pintar el campo en rojo
  const claseCampo = (campo, base = 'form-control') =>
    `${base} ${tocados[campo] && errores[campo] ? 'is-invalid' : ''}`

  return (
    <form className="panel" onSubmit={manejarEnvio} noValidate>
      <h5 className="fw-bold mb-3">
        <i className={`bi ${cancionEditar ? 'bi-pencil-square' : 'bi-plus-circle'} me-2 texto-degradado`}></i>
        {cancionEditar ? 'Editar canción' : 'Agregar canción'}
      </h5>

      <div className="mb-3">
        <label htmlFor="titulo" className="form-label">Título *</label>
        <input
          id="titulo"
          name="titulo"
          className={claseCampo('titulo')}
          placeholder="Ej: Blinding Lights"
          value={datos.titulo}
          onChange={manejarCambio}
          onBlur={manejarBlur}
          maxLength={80}
        />
        <div className="invalid-feedback">{errores.titulo}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="artista" className="form-label">Artista *</label>
        <input
          id="artista"
          name="artista"
          className={claseCampo('artista')}
          placeholder="Ej: The Weeknd"
          value={datos.artista}
          onChange={manejarCambio}
          onBlur={manejarBlur}
          maxLength={60}
        />
        <div className="invalid-feedback">{errores.artista}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="album" className="form-label">Álbum *</label>
        <input
          id="album"
          name="album"
          className={claseCampo('album')}
          placeholder="Ej: After Hours"
          value={datos.album}
          onChange={manejarCambio}
          onBlur={manejarBlur}
          maxLength={80}
        />
        <div className="invalid-feedback">{errores.album}</div>
      </div>

      <div className="row">
        <div className="col-sm-7 mb-3">
          <label htmlFor="genero" className="form-label">Género *</label>
          <select
            id="genero"
            name="genero"
            className={claseCampo('genero', 'form-select')}
            value={datos.genero}
            onChange={manejarCambio}
            onBlur={manejarBlur}
          >
            <option value="">Selecciona...</option>
            {generos.map((genero) => (
              <option key={genero} value={genero}>{genero}</option>
            ))}
          </select>
          <div className="invalid-feedback">{errores.genero}</div>
        </div>

        <div className="col-sm-5 mb-3">
          <label htmlFor="duracion" className="form-label">Duración *</label>
          <input
            id="duracion"
            name="duracion"
            className={claseCampo('duracion')}
            placeholder="3:45"
            value={datos.duracion}
            onChange={manejarCambio}
            onBlur={manejarBlur}
            maxLength={5}
          />
          <div className="invalid-feedback">{errores.duracion}</div>
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="portada" className="form-label">
          URL de la portada <span className="texto-suave">(opcional)</span>
        </label>
        <input
          id="portada"
          name="portada"
          className={claseCampo('portada')}
          placeholder="https://..."
          value={datos.portada}
          onChange={manejarCambio}
          onBlur={manejarBlur}
        />
        <div className="invalid-feedback">{errores.portada}</div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn-kodigo flex-fill">
          {cancionEditar ? 'Guardar cambios' : 'Agregar a la biblioteca'}
        </button>
        {cancionEditar && (
          <button type="button" className="btn-borde" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default FormularioCancion
