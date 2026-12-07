import { useCallback, useEffect, useState } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Reproductor from './components/Reproductor'
import Alertas from './components/Alertas'
import Inicio from './pages/Inicio'
import Explorar from './pages/Explorar'
import Biblioteca from './pages/Biblioteca'
import Usuarios from './pages/Usuarios'
import DetalleUsuario from './pages/DetalleUsuario'
import Publicaciones from './pages/Publicaciones'
import NoEncontrado from './pages/NoEncontrado'
import cancionesIniciales from './data/canciones'

// Lee la biblioteca guardada en el navegador, si no hay usa las canciones iniciales
const cargarBiblioteca = () => {
  try {
    const guardada = localStorage.getItem('kodigo-biblioteca')
    return guardada ? JSON.parse(guardada) : cancionesIniciales
  } catch {
    return cancionesIniciales
  }
}

function App() {
  // ===== Estados globales de la app =====
  const [biblioteca, setBiblioteca] = useState(cargarBiblioteca)
  const [cancionActual, setCancionActual] = useState(null)
  const [reproduciendo, setReproduciendo] = useState(false)
  const [cola, setCola] = useState([])
  const [alertas, setAlertas] = useState([])

  // cada vez que cambia la biblioteca la guardo en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('kodigo-biblioteca', JSON.stringify(biblioteca))
    } catch {
      // si el navegador no deja guardar, la app sigue funcionando igual
    }
  }, [biblioteca])

  // ===== Alertas =====
  const mostrarAlerta = useCallback((mensaje, tipo = 'exito') => {
    setAlertas((anteriores) => [...anteriores, { id: Date.now() + Math.random(), mensaje, tipo }])
  }, [])

  const cerrarAlerta = useCallback((id) => {
    setAlertas((anteriores) => anteriores.filter((alerta) => alerta.id !== id))
  }, [])

  // ===== Reproductor =====
  // lista: las canciones de donde se dio play, para poder pasar a la siguiente
  const reproducir = (cancion, lista = []) => {
    if (cancionActual && cancionActual.id === cancion.id) {
      setReproduciendo(!reproduciendo)
      return
    }

    if (!cancion.preview) {
      mostrarAlerta('Esta canción no tiene vista previa disponible', 'info')
      return
    }

    setCancionActual(cancion)
    setCola(lista.filter((item) => item.preview))
    setReproduciendo(true)
  }

  const cambiarCancion = (direccion) => {
    if (!cancionActual || cola.length === 0) return
    const posicion = cola.findIndex((item) => item.id === cancionActual.id)
    const nueva = (posicion + direccion + cola.length) % cola.length
    setCancionActual(cola[nueva])
    setReproduciendo(true)
  }

  const errorReproductor = useCallback((mensaje) => mostrarAlerta(mensaje, 'error'), [mostrarAlerta])

  // ===== Biblioteca (crear, editar, eliminar) =====
  const estaEnBiblioteca = (cancion) =>
    biblioteca.some(
      (item) =>
        item.id === cancion.id ||
        (item.titulo.toLowerCase() === cancion.titulo.toLowerCase() &&
          item.artista.toLowerCase() === cancion.artista.toLowerCase())
    )

  const agregarCancion = (cancion) => {
    if (estaEnBiblioteca(cancion)) {
      mostrarAlerta('Esa canción ya está en tu biblioteca', 'info')
      return false
    }
    const nueva = { preview: '', ...cancion, id: cancion.id || Date.now() }
    setBiblioteca([nueva, ...biblioteca])
    mostrarAlerta(`"${nueva.titulo}" se agregó a tu biblioteca`)
    return true
  }

  const editarCancion = (id, datos) => {
    setBiblioteca(biblioteca.map((item) => (item.id === id ? { ...item, ...datos } : item)))
    // si la cancion editada es la que suena, tambien actualizo el reproductor
    if (cancionActual && cancionActual.id === id) {
      setCancionActual({ ...cancionActual, ...datos })
    }
    mostrarAlerta('Canción actualizada')
  }

  const eliminarCancion = (id) => {
    const cancion = biblioteca.find((item) => item.id === id)
    setBiblioteca(biblioteca.filter((item) => item.id !== id))
    if (cancionActual && cancionActual.id === id) {
      setReproduciendo(false)
      setCancionActual(null)
    }
    mostrarAlerta(`"${cancion.titulo}" se eliminó de tu biblioteca`)
  }

  // props que comparten las paginas de musica
  const propsMusica = {
    cancionActual,
    reproduciendo,
    alReproducir: reproducir,
  }

  return (
    <HashRouter>
      <Navbar totalBiblioteca={biblioteca.length} />
      <Alertas alertas={alertas} alCerrar={cerrarAlerta} />

      <main className="contenido">
        <Routes>
          <Route
            path="/"
            element={<Inicio {...propsMusica} biblioteca={biblioteca} estaEnBiblioteca={estaEnBiblioteca} alAgregar={agregarCancion} />}
          />
          <Route
            path="/explorar"
            element={<Explorar {...propsMusica} estaEnBiblioteca={estaEnBiblioteca} alAgregar={agregarCancion} />}
          />
          <Route
            path="/biblioteca"
            element={
              <Biblioteca
                {...propsMusica}
                biblioteca={biblioteca}
                alAgregar={agregarCancion}
                alEditar={editarCancion}
                alEliminar={eliminarCancion}
              />
            }
          />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/:id" element={<DetalleUsuario mostrarAlerta={mostrarAlerta} />} />
          <Route path="/publicaciones" element={<Publicaciones />} />
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>

      <Footer />

      <Reproductor
        cancion={cancionActual}
        reproduciendo={reproduciendo}
        setReproduciendo={setReproduciendo}
        alSiguiente={() => cambiarCancion(1)}
        alAnterior={() => cambiarCancion(-1)}
        alError={errorReproductor}
      />
    </HashRouter>
  )
}

export default App
