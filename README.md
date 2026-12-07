# Kodigo Music 🎵

Single Page Application hecha con **React + Vite** que simula una plataforma de música digital, parecida a Spotify o Apple Music pero en versión sencilla.

🔗 **Demo:** https://isaac-devsv.github.io/kodigo-music/

## Funcionalidades

- **Inicio:** canciones destacadas, géneros y lo último agregado a la biblioteca.
- **Explorar:** buscador de canciones reales usando la API de iTunes, con vista previa de 30 segundos.
- **Biblioteca:** agregar, editar y eliminar canciones con un formulario validado. Se guarda en `localStorage`.
- **Usuarios:** lista de usuarios de la comunidad con buscador.
- **Detalle de usuario:** perfil con sus publicaciones, donde se pueden crear, editar y eliminar (POST, PUT y DELETE).
- **Publicaciones:** todas las publicaciones con filtro por usuario, búsqueda y paginación.
- **Reproductor:** barra inferior con play/pausa, siguiente, anterior, progreso y volumen.
- Mensajes de estado: cargando, error con botón de reintentar, sin resultados y alertas de éxito.
- Diseño responsive (celular, tablet y computadora).

## Tecnologías

- React 19 (useState, useEffect, useRef, useCallback)
- React Router DOM (HashRouter, rutas dinámicas con `useParams` y `useSearchParams`)
- Bootstrap 5 y Bootstrap Icons
- Fetch API
- GitHub Pages

## APIs utilizadas

| API | Uso |
| --- | --- |
| [iTunes Search API](https://performance-partners.apple.com/search-api) | Buscar canciones (GET) |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Usuarios y publicaciones (GET, POST, PUT, DELETE) |

> JSONPlaceholder es una API de prueba: responde a POST, PUT y DELETE pero no guarda los cambios, por eso la app actualiza el estado con la respuesta.

## Estructura

```
src/
├── components/   # componentes reutilizables (Navbar, TarjetaCancion, Formularios, Reproductor...)
├── data/         # canciones iniciales de la biblioteca
├── pages/        # vistas de cada ruta
├── services/     # funciones para consumir las APIs
├── App.jsx       # rutas y estado global
└── main.jsx
```

## Validaciones del formulario

- Ningún campo obligatorio puede ir vacío.
- Título y artista con mínimo 2 caracteres.
- Duración con formato `mm:ss` (ejemplo `3:45`).
- La URL de la portada es opcional, pero si se escribe debe ser válida.
- No se puede agregar una canción repetida.

## Cómo correr el proyecto

```bash
git clone https://github.com/Isaac-devsv/kodigo-music.git
cd kodigo-music
npm install
npm run dev
```

## Despliegue

```bash
npm run deploy
```

Esto genera el build y lo sube a la rama `gh-pages`.

---

Hecho por **Isaac Flores** - Kodigo Academy
