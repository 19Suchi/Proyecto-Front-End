// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez

const URL_GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search';
const URL_FORECAST = 'https://api.open-meteo.com/v1/forecast';

// Busca ciudades por nombre usando la API de Geocoding de Open-Meteo
export async function buscarCiudadesPorNombre(nombreCiudad) {
  const consulta = nombreCiudad?.trim();
  if (!consulta) {
    return [];
  }

  const url = `${URL_GEOCODING}?name=${encodeURIComponent(consulta)}&count=5&language=es&format=json`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('Error al buscar la ciudad.');
  }

  const datos = await respuesta.json();
  return datos.results || [];
}

// Obtiene el clima actual por latitud y longitud usando Open-Meteo
export async function obtenerClimaPorCoordenadas(latitud, longitud, opciones = {}) {
  if (latitud === undefined || longitud === undefined) {
    throw new Error('Faltan coordenadas para consultar el clima.');
  }

  const unidadTempApi = opciones.unidadTemperatura === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  const unidadVientoApi = opciones.unidadViento === 'mph' ? 'mph' : 'kmh';

  const params = new URLSearchParams({
    latitude: String(latitud),
    longitude: String(longitud),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'wind_speed_10m',
      'weather_code',
      'is_day',
    ].join(','),
    temperature_unit: unidadTempApi,
    wind_speed_unit: unidadVientoApi,
    timezone: 'auto',
  });

  const url = `${URL_FORECAST}?${params.toString()}`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudo cargar la informacion del clima.');
  }

  const datos = await respuesta.json();
  const actual = datos.current;

  if (!actual) {
    throw new Error('La respuesta del clima no trae datos actuales.');
  }

  // Devolvemos un objeto limpio para que todo el proyecto use los mismos nombres
  return {
    temperatura: actual.temperature_2m,
    sensacionTermica: actual.apparent_temperature,
    humedad: actual.relative_humidity_2m,
    velocidadViento: actual.wind_speed_10m,
    codigoClima: actual.weather_code,
    esNoche: actual.is_day === 0,
    unidadTemperatura: unidadTempApi,
    unidadViento: unidadVientoApi,
    horaActualizacion: actual.time,
  };
}