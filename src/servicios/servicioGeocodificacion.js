// Proyecto: STORMIX
// Responsable: Itzayana Yaneth Guillen Suchiapa
// Búsqueda de ciudades con la API de Geocoding de Open-Meteo.

const URL_GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search';

// Busca ciudades por nombre y las devuelve con el formato de STORMIX.
export async function buscarCiudadesPorNombre(nombreCiudad) {
  const consulta = nombreCiudad?.trim();

  if (!consulta) return [];

  const url = `${URL_GEOCODING}?name=${encodeURIComponent(consulta)}&count=5&language=es&format=json`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudieron buscar las ciudades. Revisa tu conexión e intenta de nuevo.');
  }

  const datos = await respuesta.json();

  return (datos.results || []).map((ciudad) => ({
    idApi: ciudad.id,
    nombre: ciudad.name,
    region: ciudad.admin1 || '',
    pais: ciudad.country || '',
    latitud: ciudad.latitude,
    longitud: ciudad.longitude,
  }));
}
