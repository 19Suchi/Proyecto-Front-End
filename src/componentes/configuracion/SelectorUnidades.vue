<!--
  Proyecto: STORMIX
  Selector global de unidades. Al cambiar, toda la app se actualiza
  porque todos los componentes muestran los datos con almacenConfiguracion.
-->
<script setup>
import { storeToRefs } from 'pinia';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';

const almacenConfig = useAlmacenConfiguracion();
const { unidadTemperatura, unidadViento } = storeToRefs(almacenConfig);

const opcionesTemperatura = [
  { valor: 'celsius', texto: '°C' },
  { valor: 'fahrenheit', texto: '°F' },
];

const opcionesViento = [
  { valor: 'kmh', texto: 'km/h' },
  { valor: 'mph', texto: 'mph' },
];
</script>

<template>
  <div class="selector-unidades">
    <div class="grupo" role="group" aria-label="Unidad de temperatura">
      <button
        v-for="opcion in opcionesTemperatura"
        :key="opcion.valor"
        type="button"
        :class="{ activa: unidadTemperatura === opcion.valor }"
        :aria-pressed="unidadTemperatura === opcion.valor"
        @click="unidadTemperatura = opcion.valor"
      >
        {{ opcion.texto }}
      </button>
    </div>

    <div class="grupo" role="group" aria-label="Unidad de viento">
      <button
        v-for="opcion in opcionesViento"
        :key="opcion.valor"
        type="button"
        :class="{ activa: unidadViento === opcion.valor }"
        :aria-pressed="unidadViento === opcion.valor"
        @click="unidadViento = opcion.valor"
      >
        {{ opcion.texto }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.selector-unidades {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.grupo {
  display: flex;
  padding: 3px;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.18);
  border-radius: 10px;
}

.grupo button {
  min-width: 48px;
  padding: 7px 11px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #91a5bf;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.grupo button:hover {
  color: #edf7ff;
}

.grupo button.activa {
  background: #27c9df;
  color: #071827;
}

.grupo button:focus-visible {
  outline: 2px solid #62e2ef;
  outline-offset: 1px;
}
</style>
