<script setup>
// Proyecto: STORMIX
// Vista: historial de ciudades consultadas.

import ListaFavoritas from '../componentes/ciudades/ListaFavoritas.vue';
import { usarNavegacion } from '../composables/usarNavegacion';

const { abrirCiudad } = usarNavegacion();
</script>

<template>
  <ListaFavoritas @seleccionar-ciudad="abrirCiudad" />
</template>
