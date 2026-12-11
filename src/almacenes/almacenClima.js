// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
// Ampliación: almacenamiento de pronósticos

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// Store global para guardar el clima de la ciudad activa y sus estados.
export const useAlmacenClima = defineStore('clima', () => {
  // Datos del clima actual (siempre en °C y km/h).
  const climaActual = ref(null);

  // Ciudad activa (nombre, pais, latitud, longitud, id).
  // Se guarda al iniciar la carga para poder reintentar si falla.
  const ciudadActiva = ref(null);

  // Estados de la consulta.
  const cargando = ref(false);
  const error = ref(null);

  // Pronósticos derivados de climaActual (no se guardan dos veces).
  const pronosticoHoras = computed(() => climaActual.value?.pronosticoHoras || []);
  const pronosticoDias = computed(() => climaActual.value?.pronosticoDias || []);

  // La API respondió bien, pero no trajo datos.
  const sinResultados = computed(() => {
    return !cargando.value && !error.value && !!ciudadActiva.value && !climaActual.value;
  });

  function iniciarCarga(ciudad) {
    ciudadActiva.value = ciudad;
    climaActual.value = null;
    cargando.value = true;
    error.value = null;
  }

  function guardarClima(datosClima) {
    climaActual.value = datosClima;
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
    pronosticoHoras,
    pronosticoDias,
    cargando,
    error,
    sinResultados,
    iniciarCarga,
    guardarClima,
    guardarError,
    limpiarEstado,
  };
});
