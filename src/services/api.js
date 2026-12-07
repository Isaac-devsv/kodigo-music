// ===== URLs de las APIs que usa la app =====
// iTunes: canciones reales con portada y preview de 30 segundos
// JSONPlaceholder: usuarios y publicaciones de la comunidad (permite GET, POST, PUT y DELETE)
const URL_ITUNES = 'https://itunes.apple.com/search'
const URL_COMUNIDAD = 'https://jsonplaceholder.typicode.com'

// Funcion base: hace el fetch y revisa si la respuesta vino bien
const peticion = async (url, opciones = {}) => {
  const respuesta = await fetch(url, opciones)

  // fetch solo falla si no hay internet, un 404 o 500 hay que revisarlo a mano
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con error (código ${respuesta.status})`)
  }

  return respuesta.json()
}

// Convierte una cancion de iTunes al formato que uso en la app
const formatearCancion = (item) => {
  const segundos = Math.floor((item.trackTimeMillis || 0) / 1000)
  const minutos = Math.floor(segundos / 60)
  const resto = String(segundos % 60).padStart(2, '0')

  return {
    id: item.trackId,
    titulo: item.trackName,
    artista: item.artistName,
    album: item.collectionName,
    genero: item.primaryGenreName,
    duracion: `${minutos}:${resto}`,
    portada: item.artworkUrl100 ? item.artworkUrl100.replace('100x100', '300x300') : '',
    preview: item.previewUrl || '',
  }
}

// ===== Canciones (iTunes) =====
export const buscarCanciones = async (termino, limite = 24) => {
  const url = `${URL_ITUNES}?term=${encodeURIComponent(termino)}&entity=song&limit=${limite}&country=US`
  const datos = await peticion(url)
  return datos.results.map(formatearCancion)
}

// ===== Usuarios (JSONPlaceholder) =====
export const obtenerUsuarios = () => peticion(`${URL_COMUNIDAD}/users`)

export const obtenerUsuario = (id) => peticion(`${URL_COMUNIDAD}/users/${id}`)

// ===== Publicaciones (JSONPlaceholder) =====
export const obtenerPublicaciones = () => peticion(`${URL_COMUNIDAD}/posts`)

export const obtenerPublicacionesDeUsuario = (idUsuario) =>
  peticion(`${URL_COMUNIDAD}/posts?userId=${idUsuario}`)

export const crearPublicacion = (publicacion) =>
  peticion(`${URL_COMUNIDAD}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify(publicacion),
  })

export const editarPublicacion = (id, publicacion) =>
  peticion(`${URL_COMUNIDAD}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify(publicacion),
  })

export const eliminarPublicacion = (id) =>
  peticion(`${URL_COMUNIDAD}/posts/${id}`, { method: 'DELETE' })

// Mensaje entendible cuando algo falla
export const mensajeError = (error) => {
  if (error.message.includes('Failed to fetch')) {
    return 'Sin conexión: revisa tu internet e inténtalo de nuevo.'
  }
  return error.message
}
