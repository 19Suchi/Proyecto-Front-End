// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// Store global para guardar el clima actual y los estados de cargando, error y vacio
export const useAlmacenClima = defineStore('clima', () => {
  // Datos normalizados del clima actual
  const climaActual = ref(null);
  // Ciudad activa (nombre, pais, latitud, longitud)
  const ciudadActiva = ref(null);
  // Verdadero mientras se pide informacion a la API
  const cargando = ref(false);
  // Texto de error si algo falla; null si no hay error
  const error = ref(null);

  // Verdadero cuando no esta cargando, no hay error y no hay datos de clima
  const sinResultados = computed(() => {
    return !cargando.value && !error.value && !climaActual.value;
  });

  function iniciarCarga() {
    cargando.value = true;
    error.value = null;
  }

  function guardarClima(datosClima, ciudad = null) {
    climaActual.value = datosClima;
    if (ciudad !== undefined) {
      ciudadActiva.value = ciudad;
    }
    cargando.value = false;
    error.value = null;
  }

  function guardarError(mensaje) {
    error.value = mensaje || 'No se pudo obtener el clima.';
    cargando.value = false;
  }

  function limpiarEstado() {
    climaActual.value = null;
    ciudadActiva.value = null;
    cargando.value = false;
    error.value = null;
  }

  return {
    climaActual,
    ciudadActiva,
    cargando,
    error,
    sinResultados,
    iniciarCarga,
    guardarClima,
    guardarError,
    limpiarEstado,
  };
});