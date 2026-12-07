import { useEffect, useRef, useState } from 'react'
import Portada from './Portada'

// pasa los segundos a formato 0:00
const formatearTiempo = (segundos) => {
  if (!segundos || isNaN(segundos)) return '0:00'
  const min = Math.floor(segundos / 60)
  const seg = String(Math.floor(segundos % 60)).padStart(2, '0')
  return `${min}:${seg}`
}

const Reproductor = ({ cancion, reproduciendo, setReproduciendo, alSiguiente, alAnterior, alError }) => {
  const audioRef = useRef(null)
  const [tiempo, setTiempo] = useState(0)
  const [duracion, setDuracion] = useState(0)
  const [volumen, setVolumen] = useState(0.7)

  // cada vez que cambia la cancion o el estado de play/pausa
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !cancion) return

    if (reproduciendo) {
      audio.play().catch(() => {
        setReproduciendo(false)
      })
    } else {
      audio.pause()
    }
  }, [cancion, reproduciendo, setReproduciendo])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volumen
  }, [volumen])

  if (!cancion) {
    return (
      <div className="reproductor justify-content-center texto-suave">
        <i className="bi bi-headphones me-2"></i>
        Elige una canción para empezar a escuchar
      </div>
    )
  }

  const cambiarTiempo = (e) => {
    audioRef.current.currentTime = Number(e.target.value)
    setTiempo(Number(e.target.value))
  }

  const progreso = duracion ? (tiempo / duracion) * 100 : 0

  return (
    <div className="reproductor">
      {/* barrita de progreso que se ve en celular */}
      <div
        className="d-md-none position-absolute top-0 start-0"
        style={{ height: 2, width: `${progreso}%`, background: 'var(--degradado)' }}
      ></div>

      <audio
        ref={audioRef}
        src={cancion.preview}
        onTimeUpdate={(e) => setTiempo(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuracion(e.target.duration)}
        onEnded={alSiguiente}
        onError={() => {
          setReproduciendo(false)
          alError('No se pudo reproducir esta canción')
        }}
      />

      <div className="reproductor-info">
        <Portada src={cancion.portada} alt={cancion.album} />
        <div className="text-truncate">
          <div className="fw-semibold text-truncate">{cancion.titulo}</div>
          <small className="texto-suave">{cancion.artista}</small>
        </div>
      </div>

      <div className="reproductor-controles">
        <div className="d-flex align-items-center gap-3">
          <button className="btn-icono border-0 ocultar-movil" onClick={alAnterior} title="Anterior">
            <i className="bi bi-skip-start-fill fs-5"></i>
          </button>
          <button
            className="btn-reproducir"
            onClick={() => setReproduciendo(!reproduciendo)}
            aria-label={reproduciendo ? 'Pausar' : 'Reproducir'}
          >
            <i className={`bi ${reproduciendo ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
          </button>
          <button className="btn-icono border-0" onClick={alSiguiente} title="Siguiente">
            <i className="bi bi-skip-end-fill fs-5"></i>
          </button>
        </div>

        <div className="barra">
          <span>{formatearTiempo(tiempo)}</span>
          <input type="range" min="0" max={duracion || 0} step="0.1" value={tiempo} onChange={cambiarTiempo} />
          <span>{formatearTiempo(duracion)}</span>
        </div>
      </div>

      <div className="reproductor-extra">
        <small className="texto-suave me-2">Vista previa 30s</small>
        <i className={`bi ${volumen === 0 ? 'bi-volume-mute' : 'bi-volume-up'} texto-suave`}></i>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volumen}
          onChange={(e) => setVolumen(Number(e.target.value))}
          aria-label="Volumen"
        />
      </div>
    </div>
  )
}

export default Reproductor
