<!--
  Proyecto: STORMIX
  Muestra el clima de la ciudad activa con sus estados:
  cargando, error (con reintentar), sin resultados y datos.
  Lo usan DetalleCiudad.vue y VistaPronostico.vue.
-->
<script setup>
import { usarClima } from '../../composables/usarClima';
import EstadoCarga from '../comunes/EstadoCarga.vue';
import EstadoError from '../comunes/EstadoError.vue';
import EstadoVacio from '../comunes/EstadoVacio.vue';
import DashboardInicio from '../vistas/DashboardInicio.vue';

const { climaActual, cargando, error, reintentarCarga } = usarClima();
</script>

<template>
  <EstadoCarga v-if="cargando" mensaje="Consultando el clima..." />

  <EstadoError
    v-else-if="error"
    :mensaje="error"
    @reintentar="reintentarCarga"
  />

  <DashboardInicio v-else-if="climaActual" />

  <EstadoVacio
    v-else
    titulo="Sin información del clima"
    descripcion="No encontramos datos meteorológicos para esta ciudad."
  />
</template>
