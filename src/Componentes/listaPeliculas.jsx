import TarjetaPelicula from './cartaPelicula'

function ListaPeliculas({
  peliculas,
  alSeleccionar,
  alFavorito,
  favoritos
}) {

  return (
    <div className="lista-peliculas">

      {peliculas.map((pelicula) => (

        <TarjetaPelicula
          key={pelicula.imdbID}

          pelicula={pelicula}

          alSeleccionar={alSeleccionar}

          alFavorito={alFavorito}

          esFavorita={favoritos?.some(
            (f) => f.imdbID === pelicula.imdbID
          )}

        />

      ))}

    </div>
  )
}

export default ListaPeliculas