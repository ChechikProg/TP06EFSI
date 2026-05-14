import axios from 'axios'

const API_KEY = '673f2cbf'
const URL_BASE = 'https://www.omdbapi.com/'

const clienteOmdb = axios.create({
  baseURL: URL_BASE,
  params: { apikey: API_KEY }
})

export const buscarPeliculas = async (consulta, tipo = '') => {
  const respuesta = await clienteOmdb.get('/', {
    params: { s: consulta, type: tipo || undefined }
  })
  return respuesta.data
}

export const obtenerPeliculaPorId = async (imdbID) => {
  const respuesta = await clienteOmdb.get('/', {
    params: { i: imdbID, plot: 'full' }
  })
  return respuesta.data
}

