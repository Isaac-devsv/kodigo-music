// Canciones que trae la biblioteca la primera vez que se abre la app
const cancionesIniciales = [
  {
    id: 1,
    titulo: 'Flowers',
    artista: 'Miley Cyrus',
    album: 'Endless Summer Vacation',
    genero: 'Pop',
    duracion: '3:20',
    portada: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8c/67/ff/8c67ff91-31c3-3fef-1884-ce3ec89f3af4/196589946874.jpg/300x300bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/9e/f7/689ef7fe-14fe-a846-c87f-7d3b2d6344b1/mzaf_4167137058064023087.plus.aac.p.m4a',
  },
  {
    id: 2,
    titulo: 'Bohemian Rhapsody',
    artista: 'Queen',
    album: 'A Night At The Opera',
    genero: 'Rock',
    duracion: '5:54',
    portada: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8b/0a/ea/8b0aea60-6f4a-195b-5958-cdf459c2333b/602527644271.jpg/300x300bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4b/83/09/4b8309c3-e3b2-10bd-ea80-ec017d832503/mzaf_9752264660400108875.plus.aac.p.m4a',
  },
  {
    id: 3,
    titulo: 'As It Was',
    artista: 'Harry Styles',
    album: "Harry's House",
    genero: 'Pop',
    duracion: '2:47',
    portada: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2a/19/fb/2a19fb85-2f70-9e44-f2a9-82abe679b88e/886449990061.jpg/300x300bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/10/16/67101606-3869-ca44-6c03-e13d6322cb51/mzaf_1135399237022217274.plus.aac.p.m4a',
  },
  {
    id: 4,
    titulo: 'La Bachata',
    artista: 'Manuel Turizo',
    album: 'La Bachata - Single',
    genero: 'Latina',
    duracion: '2:42',
    portada: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/df/70/11/df701101-9f0f-3c43-ff6d-2186235d7e9c/196589129123.jpg/300x300bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/24/81/01248106-a8d0-4f9d-624c-def1507fcacd/mzaf_1576667165426684109.plus.aac.p.m4a',
  },
  {
    id: 5,
    titulo: 'Si Antes Te Hubiera Conocido',
    artista: 'KAROL G',
    album: 'Si Antes Te Hubiera Conocido - Single',
    genero: 'Latina',
    duracion: '3:15',
    portada: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a0/60/94/a060947c-54d8-0fad-c558-eed12600224c/24UMGIM62705.rgb.jpg/300x300bb.jpg',
    preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/07/33/0f0733c9-76b3-39f9-9115-9031acd75839/mzaf_249954100848422596.plus.aac.p.m4a',
  },
]

// Generos para el select del formulario
export const generos = ['Pop', 'Rock', 'Latina', 'Reggaeton', 'Hip-Hop', 'Electrónica', 'Jazz', 'Clásica', 'Otro']

export default cancionesIniciales
