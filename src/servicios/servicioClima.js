// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
// Ampliación: pronóstico por horas y cinco días
//
// IMPORTANTE: los datos SIEMPRE se piden en °C y km/h.
// La conversión a °F / mph se hace solo al mostrar, con
// almacenConfiguracion.mostrarTemperatura() y mostrarViento().

const URL_FORECAST = 'https://api.open-meteo.com/v1/forecast';

// Obtiene el clima actual y los pronósticos por coordenadas.
export async function obtenerClimaPorCoordenadas(latitud, longitud) {
  if (latitud === undefined || longitud === undefined) {
    throw new Error('Faltan coordenadas para consultar el clima.');
  }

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

    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'is_day',
    ].join(','),

    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
    ].join(','),

    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    timezone: 'auto',
    forecast_days: '5',
  });

  const respuesta = await fetch(`${URL_FORECAST}?${params.toString()}`);

  if (!respuesta.ok) {
    throw new Error('No se pudo cargar la información del clima. Intenta de nuevo en unos segundos.');
  }

  const datos = await respuesta.json();
  const actual = datos.current;

  if (!actual || !datos.hourly || !datos.daily) {
    throw new Error('La respuesta del clima llegó incompleta.');
  }

  // Fecha y hora local de la ciudad, por ejemplo "2026-12-11T14:15".
  const fechaHoy = actual.time.substring(0, 10);
  const horaActual = actual.time.substring(0, 13); // "2026-12-11T14"

  // Pronóstico por horas del día actual (00:00 a 23:00 hora local).
  const pronosticoHoras = [];
  datos.hourly.time.forEach((hora, i) => {
    if (!hora.startsWith(fechaHoy)) return;

    pronosticoHoras.push({
      hora,
      temperatura: datos.hourly.temperature_2m[i],
      probabilidadLluvia: datos.hourly.precipitation_probability[i] ?? 0,
      codigoClima: datos.hourly.weather_code[i],
      esNoche: datos.hourly.is_day[i] === 0,
      esActual: hora.startsWith(horaActual),
    });
  });

  // Pronóstico de cinco días.
  const pronosticoDias = datos.daily.time.map((fecha, i) => ({
    fecha,
    codigoClima: datos.daily.weather_code[i],
    temperaturaMaxima: datos.daily.temperature_2m_max[i],
    temperaturaMinima: datos.daily.temperature_2m_min[i],
    probabilidadLluvia: datos.daily.precipitation_probability_max[i] ?? 0,
    amanecer: datos.daily.sunrise[i],
    atardecer: datos.daily.sunset[i],
  }));

  return {
    temperatura: actual.temperature_2m,
    sensacionTermica: actual.apparent_temperature,
    humedad: actual.relative_humidity_2m,
    velocidadViento: actual.wind_speed_10m,
    codigoClima: actual.weather_code,
    esNoche: actual.is_day === 0,
    horaActualizacion: actual.time,
    fechaHoy,

    pronosticoHoras,
    pronosticoDias,
  };
}
