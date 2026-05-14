import { useState, useEffect } from 'react'

import BarraBusqueda from './Componentes/barraBusqueda'
import ListaPeliculas from './Componentes/listaPeliculas'
import DetallePelicula from './Componentes/detallePelicula'
import Cargando from './Componentes/cargador'
import MensajeError from './Componentes/msjError'

import { buscarPeliculas, obtenerPeliculaPorId } from './Servicios/omdbApi'

import './App.css'

function App() {
  const [resultados, setResultados] = useState([])
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [cargandoDetalle, setCargandoDetalle] = useState(false)
  const [error, setError] = useState(null)
  const [seBusco, setSeBusco] = useState(false)

  const [favoritos, setFavoritos] = useState(() => {
    const guardados = localStorage.getItem('favoritos')
    return guardados ? JSON.parse(guardados) : []
  })

  // ✅ NUEVO USEEFFECT
  useEffect(() => {
    document.title = 'Buscador IMDb'
  }, [])

  const manejarBusqueda = async (consulta, tipo) => {
    setCargando(true)
    setError(null)
    setResultados([])
    setSeBusco(true)
    setPeliculaSeleccionada(null)

    try {
      const datos = await buscarPeliculas(consulta, tipo)

      if (datos.Response === 'True') {
        setResultados(datos.Search)
      } else {
        setResultados([])
      }
    } catch (err) {
      setError('Ocurrió un error al buscar.')
    } finally {
      setCargando(false)
    }
  }

  const manejarSeleccion = async (imdbID) => {
    setCargandoDetalle(true)
    setError(null)

    try {
      const datos = await obtenerPeliculaPorId(imdbID)
      setPeliculaSeleccionada(datos)
    } catch (err) {
      setError('No se pudo cargar el detalle.')
    } finally {
      setCargandoDetalle(false)
    }
  }

  const manejarCerrarDetalle = () => {
    setPeliculaSeleccionada(null)
  }

  const manejarLimpiar = () => {
    setResultados([])
    setError(null)
    setSeBusco(false)
    setPeliculaSeleccionada(null)
  }

  const manejarFavorito = (pelicula) => {
    const yaExiste = favoritos.find(
      (f) => f.imdbID === pelicula.imdbID
    )

    const actualizados = yaExiste
      ? favoritos.filter((f) => f.imdbID !== pelicula.imdbID)
      : [...favoritos, pelicula]

    setFavoritos(actualizados)

    localStorage.setItem(
      'favoritos',
      JSON.stringify(actualizados)
    )
  }

  return (
    <div className="aplicacion">
      <header className="encabezado">
        <h1>🎬 Buscador de Películas</h1>

        <BarraBusqueda
          alBuscar={manejarBusqueda}
          alLimpiar={manejarLimpiar}
        />
      </header>

      <main className="contenido-principal">

        {(cargando || cargandoDetalle) && <Cargando />}

        {error && (
          <MensajeError mensaje={error} />
        )}

        {!cargando &&
          seBusco &&
          resultados.length === 0 &&
          !error && (
            <p className="sin-resultados">
              No se encontraron resultados.
            </p>
          )}

        {resultados.length > 0 && (
          <ListaPeliculas
            peliculas={resultados}
            alSeleccionar={manejarSeleccion}
            alFavorito={manejarFavorito}
            favoritos={favoritos}
          />
        )}

        {peliculaSeleccionada && (
          <DetallePelicula
            pelicula={peliculaSeleccionada}
            alCerrar={manejarCerrarDetalle}
          />
        )}

      </main>
    </div>
  )
}

export default App