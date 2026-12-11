// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez

// Convierte grados celsius a fahrenheit
export function celsiusAFahrenheit(grados) {
  return (Number(grados) * 9) / 5 + 32;
}

// Convierte grados fahrenheit a celsius
export function fahrenheitACelsius(grados) {
  return ((Number(grados) - 32) * 5) / 9;
}

// Convierte km/h a mph
export function kmhAMph(velocidad) {
  return Number(velocidad) / 1.609344;
}

// Convierte mph a km/h
export function mphAKmh(velocidad) {
  return Number(velocidad) * 1.609344;
}

// Formatea la temperatura para mostrarla redondeada con su simbolo
export function formatearTemperatura(valor, unidad = 'celsius') {
  if (valor === null || valor === undefined || Number.isNaN(Number(valor))) {
    return '--';
  }
  const redondeado = Math.round(Number(valor));
  const simbolo = unidad === 'fahrenheit' ? '°F' : '°C';
  return `${redondeado}${simbolo}`;
}

// Formatea la velocidad del viento para mostrarla redondeada con su unidad
export function formatearViento(valor, unidad = 'kmh') {
  if (valor === null || valor === undefined || Number.isNaN(Number(valor))) {
    return '--';
  }
  const redondeado = Math.round(Number(valor));
  const etiqueta = unidad === 'mph' ? 'mph' : 'km/h';
  return `${redondeado} ${etiqueta}`;
}