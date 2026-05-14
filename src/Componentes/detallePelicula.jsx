function DetallePelicula({ pelicula, alCerrar }) {
  const urlPoster = pelicula.Poster !== 'N/A'
    ? pelicula.Poster
    : 'https://via.placeholder.com/300x445?text=Sin+imagen'

  const mostrarCampo = (valor) =>
    valor && valor !== 'N/A' ? valor : 'No disponible'

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div className="contenido-modal" onClick={(e) => e.stopPropagation()}>
        <button className="boton-cerrar" onClick={alCerrar}>✕</button>
        <div className="cuerpo-modal">
          <img src={urlPoster} alt={pelicula.Title} />
          <div className="info-modal">
            <h2>{mostrarCampo(pelicula.Title)}</h2>
            <p><strong>Año:</strong> {mostrarCampo(pelicula.Year)}</p>
            <p><strong>Género:</strong> {mostrarCampo(pelicula.Genre)}</p>
            <p><strong>Director:</strong> {mostrarCampo(pelicula.Director)}</p>
            <p><strong>Actores:</strong> {mostrarCampo(pelicula.Actors)}</p>
            <p><strong>Sinopsis:</strong> {mostrarCampo(pelicula.Plot)}</p>
            <p><strong>Duración:</strong> {mostrarCampo(pelicula.Runtime)}</p>
            <p><strong>Idioma:</strong> {mostrarCampo(pelicula.Language)}</p>
            <p><strong>País:</strong> {mostrarCampo(pelicula.Country)}</p>
            <p><strong>Puntaje IMDb:</strong> {mostrarCampo(pelicula.imdbRating)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetallePelicula