import { useState } from 'react'

function BarraBusqueda({ alBuscar, alLimpiar }) {
  const [texto, setTexto] = useState('')
  const [tipo, setTipo] = useState('')

  const manejarBusqueda = () => {
    if (texto.trim() !== '') {
      alBuscar(texto, tipo)
    }
  }

  const manejarTecla = (e) => {
    if (e.key === 'Enter') {
      manejarBusqueda()
    }
  }

  const manejarLimpiar = () => {
    setTexto('')
    setTipo('')
    alLimpiar()
  }

  return (
    <div className="barra-busqueda">
      <input
        type="text"
        placeholder="Buscar película o serie..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={manejarTecla}
      />
      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="">Todos</option>
        <option value="movie">Películas</option>
        <option value="series">Series</option>
        <option value="episode">Episodios</option>
      </select>
      <button onClick={manejarBusqueda}>Buscar</button>
      <button className="boton-limpiar" onClick={manejarLimpiar}>✕ Limpiar</button>
    </div>
  )
}

export default BarraBusqueda