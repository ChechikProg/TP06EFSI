function TarjetaPelicula({ pelicula, alSeleccionar, alFavorito, esFavorita }) {
  const urlPoster = pelicula.Poster !== 'N/A'
    ? pelicula.Poster
    : 'https://via.placeholder.com/300x445?text=Sin+imagen'

  return (
    <div className="tarjeta-pelicula">
      <div onClick={() => alSeleccionar(pelicula.imdbID)}>
        <img src={urlPoster} alt={pelicula.Title} />
        <div className="tarjeta-info">
          <h3>{pelicula.Title}</h3>
          <p>{pelicula.Year}</p>
          <span className="etiqueta-tipo">{pelicula.Type}</span>
        </div>
      </div>
      <button
        className="boton-favorito"
        onClick={(e) => {
          e.stopPropagation()
          alFavorito(pelicula)
        }}
      >
        {esFavorita ? '★ Guardado' : '☆ Favorito'}
      </button>
    </div>
  )
}

export default TarjetaPelicula