// Proyecto: STORMIX
// Identificador único de una ciudad a partir de sus coordenadas.
// Se usa en la ruta /city/:id, en favoritos y en el historial.

// Redondea a 4 decimales (~11 m) para que el id sea corto y estable.
function redondear(valor) {
  return Number(Number(valor).toFixed(4));
}

// Crea el id con el formato "latitud_longitud".
export function crearIdCiudad(ciudad) {
  return `${redondear(ciudad.latitud)}_${redondear(ciudad.longitud)}`;
}

// Recupera las coordenadas desde el id. Devuelve null si no es válido.
export function coordenadasDesdeId(id) {
  const partes = String(id || '').split('_');
  if (partes.length !== 2) return null;

// Evitar coordenadas vacías o con formato incorrecto.
const formatoCoordenada = /^-?\d+(\.\d+)?$/;

if (!partes.every(parte => formatoCoordenada.test(parte))) {
  return null;
}

  const latitud = Number(partes[0]);
  const longitud = Number(partes[1]);

  if (!Number.isFinite(latitud) || !Number.isFinite(longitud)) return null;
  if (Math.abs(latitud) > 90 || Math.abs(longitud) > 180) return null;

  return { latitud, longitud };
}
