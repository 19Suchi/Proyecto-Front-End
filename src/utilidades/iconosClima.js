// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez

// Tabla con los códigos WMO de Open-Meteo y los iconos que estamos usando en las vistas
const CODIGOS_CLIMA = {
  0: { descripcion: 'Despejado', icono: '☀️', iconoNoche: '🌙', clase: 'clima-despejado' },
  1: { descripcion: 'Mayormente despejado', icono: '🌤️', iconoNoche: '🌙', clase: 'clima-parcial' },
  2: { descripcion: 'Parcialmente nublado', icono: '🌤️', iconoNoche: '⛅', clase: 'clima-parcial' },
  3: { descripcion: 'Nublado', icono: '⛅', iconoNoche: '⛅', clase: 'clima-nublado' },
  45: { descripcion: 'Niebla', icono: '🌫️', iconoNoche: '🌫️', clase: 'clima-niebla' },
  48: { descripcion: 'Niebla con escarcha', icono: '🌫️', iconoNoche: '🌫️', clase: 'clima-niebla' },
  51: { descripcion: 'Llovizna ligera', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  53: { descripcion: 'Llovizna moderada', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  55: { descripcion: 'Llovizna fuerte', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  56: { descripcion: 'Llovizna helada ligera', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  57: { descripcion: 'Llovizna helada intensa', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  61: { descripcion: 'Lluvia ligera', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  63: { descripcion: 'Lluvia moderada', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  65: { descripcion: 'Lluvia fuerte', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  66: { descripcion: 'Lluvia helada ligera', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  67: { descripcion: 'Lluvia helada intensa', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  71: { descripcion: 'Nieve ligera', icono: '❄️', iconoNoche: '❄️', clase: 'clima-nieve' },
  73: { descripcion: 'Nieve moderada', icono: '❄️', iconoNoche: '❄️', clase: 'clima-nieve' },
  75: { descripcion: 'Nieve fuerte', icono: '❄️', iconoNoche: '❄️', clase: 'clima-nieve' },
  77: { descripcion: 'Granizo de nieve', icono: '❄️', iconoNoche: '❄️', clase: 'clima-nieve' },
  80: { descripcion: 'Chubascos ligeros', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  81: { descripcion: 'Chubascos moderados', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  82: { descripcion: 'Chubascos fuertes', icono: '🌧️', iconoNoche: '🌧️', clase: 'clima-lluvia' },
  85: { descripcion: 'Chubascos de nieve ligeros', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  86: { descripcion: 'Chubascos de nieve fuertes', icono: '🌨️', iconoNoche: '🌨️', clase: 'clima-nieve' },
  95: { descripcion: 'Tormenta eléctrica', icono: '⚡', iconoNoche: '⚡', clase: 'clima-tormenta' },
  96: { descripcion: 'Tormenta con granizo ligero', icono: '⚡', iconoNoche: '⚡', clase: 'clima-tormenta' },
  99: { descripcion: 'Tormenta con granizo fuerte', icono: '⚡', iconoNoche: '⚡', clase: 'clima-tormenta' },
};

// Iconos base por si ocupan alguno directo por nombre en sus tarjetas
export const ICONOS_CLIMA = {
  despejadoDia: '☀️',
  despejadoNoche: '🌙',
  parcial: '🌤️',
  nublado: '⛅',
  lluvia: '🌧️',
  nieve: '❄️',
  tormenta: '⚡',
  niebla: '🌫️',
  temperatura: '🌡️',
  humedad: '💧',
  viento: '💨',
};

// Pasen el código WMO (y true en esNoche si es horario nocturno) y les regresa texto, icono y clase
export function obtenerInfoClima(codigo, esNoche = false) {
  const numero = Number(codigo);
  const entrada = CODIGOS_CLIMA[numero];

  if (!entrada) {
    return {
      descripcion: 'Clima variable',
      icono: esNoche ? ICONOS_CLIMA.despejadoNoche : ICONOS_CLIMA.nublado,
      clase: 'clima-variable',
    };
  }

  return {
    descripcion: entrada.descripcion,
    icono: esNoche ? entrada.iconoNoche : entrada.icono,
    clase: entrada.clase,
  };
}