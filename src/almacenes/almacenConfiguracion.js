// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import {
  celsiusAFahrenheit,
  fahrenheitACelsius,
  kmhAMph,
  mphAKmh,
  formatearTemperatura,
  formatearViento,
} from '../utilidades/conversiones';

const CLAVE_STORAGE = 'config_unidades_clima_v1';

// Store global para guardar las unidades elegidas y que no se pierdan al recargar
export const useAlmacenConfiguracion = defineStore('configuracion', () => {
  // Intentamos leer lo que se guardo antes en el navegador
  let guardado = null;
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE) || 'null');
  } catch {
    guardado = null;
  }

  // 'celsius' o 'fahrenheit'
  const unidadTemperatura = ref(guardado?.unidadTemperatura || 'celsius');
  // 'kmh' o 'mph'
  const unidadViento = ref(guardado?.unidadViento || 'kmh');

  // Cada vez que cambia alguna unidad, la guardamos en localStorage
  watch([unidadTemperatura, unidadViento], ([temp, viento]) => {
    try {
      localStorage.setItem(
        CLAVE_STORAGE,
        JSON.stringify({ unidadTemperatura: temp, unidadViento: viento })
      );
    } catch {
      // Ignora errores si el navegador restringe el almacenamiento
    }
  });

  // Alterna entre celsius y fahrenheit
  function cambiarUnidadTemperatura() {
    unidadTemperatura.value =
      unidadTemperatura.value === 'celsius' ? 'fahrenheit' : 'celsius';
  }

  // Alterna entre km/h y mph
  function cambiarUnidadViento() {
    unidadViento.value = unidadViento.value === 'kmh' ? 'mph' : 'kmh';
  }

  // Convierte una temperatura desde la unidad en que vino hacia la unidad activa
  function convertirTemperatura(valor, unidadOrigen = 'celsius') {
    if (valor === null || valor === undefined || Number.isNaN(Number(valor))) {
      return null;
    }
    const num = Number(valor);
    if (unidadOrigen === unidadTemperatura.value) return num;
    if (unidadOrigen === 'celsius' && unidadTemperatura.value === 'fahrenheit') {
      return celsiusAFahrenheit(num);
    }
    if (unidadOrigen === 'fahrenheit' && unidadTemperatura.value === 'celsius') {
      return fahrenheitACelsius(num);
    }
    return num;
  }

  // Convierte velocidad de viento desde su unidad origen hacia la unidad activa
  function convertirViento(valor, unidadOrigen = 'kmh') {
    if (valor === null || valor === undefined || Number.isNaN(Number(valor))) {
      return null;
    }
    const num = Number(valor);
    if (unidadOrigen === unidadViento.value) return num;
    if (unidadOrigen === 'kmh' && unidadViento.value === 'mph') {
      return kmhAMph(num);
    }
    if (unidadOrigen === 'mph' && unidadViento.value === 'kmh') {
      return mphAKmh(num);
    }
    return num;
  }

  // Atajo para mostrar la temperatura ya convertida y con °C o °F
  function mostrarTemperatura(valor, unidadOrigen = 'celsius') {
    const convertido = convertirTemperatura(valor, unidadOrigen);
    return formatearTemperatura(convertido, unidadTemperatura.value);
  }

  // Atajo para mostrar el viento ya convertido y con km/h o mph
  function mostrarViento(valor, unidadOrigen = 'kmh') {
    const convertido = convertirViento(valor, unidadOrigen);
    return formatearViento(convertido, unidadViento.value);
  }

  return {
    unidadTemperatura,
    unidadViento,
    cambiarUnidadTemperatura,
    cambiarUnidadViento,
    convertirTemperatura,
    convertirViento,
    mostrarTemperatura,
    mostrarViento,
  };
});