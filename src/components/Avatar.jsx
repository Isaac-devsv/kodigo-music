const colores = [
  'linear-gradient(135deg, #a78bfa, #f472b6)',
  'linear-gradient(135deg, #60a5fa, #a78bfa)',
  'linear-gradient(135deg, #4ade80, #22d3ee)',
  'linear-gradient(135deg, #fbbf24, #f472b6)',
  'linear-gradient(135deg, #f87171, #fbbf24)',
]

// Circulo con las iniciales del usuario
const Avatar = ({ nombre = '', id = 0, grande = false }) => {
  const iniciales = nombre
    .split(' ')
    .filter((palabra) => palabra.length > 0)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join('')

  return (
    <div className={`avatar ${grande ? 'grande' : ''}`} style={{ background: colores[id % colores.length] }}>
      {iniciales}
    </div>
  )
}

export default Avatar
