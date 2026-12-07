import { useState } from 'react'

// Muestra la imagen del album o un icono si no tiene (o si la imagen falla)
const Portada = ({ src, alt }) => {
  const [fallo, setFallo] = useState(false)

  if (!src || fallo) {
    return (
      <div className="portada-vacia">
        <i className="bi bi-music-note-beamed"></i>
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFallo(true)} />
}

export default Portada
