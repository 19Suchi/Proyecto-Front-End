<!--
  Proyecto: STORMIX
  Responsable: Luis Carlos Perez Gomez
  Pronóstico de cinco días.
-->
<script setup>
import { computed } from 'vue';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';
import { obtenerInfoClima } from '../../utilidades/iconosClima';

const props = defineProps({
  dias: { type: Array, default: () => [] },
});

const almacenConfig = useAlmacenConfiguracion();

const diasVisibles = computed(() =>
  props.dias.map((dia, indice) => {
    const info = obtenerInfoClima(dia.codigoClima);
    return {
      ...dia,
      nombreDia:
        indice === 0
          ? 'Hoy'
          : new Date(`${dia.fecha}T12:00:00`).toLocaleDateString('es-MX', { weekday: 'long' }),
      icono: info.icono,
      descripcion: info.descripcion,
      maximaTexto: almacenConfig.mostrarTemperatura(dia.temperaturaMaxima),
      minimaTexto: almacenConfig.mostrarTemperatura(dia.temperaturaMinima),
    };
  })
);
</script>

<template>
  <div v-if="diasVisibles.length" class="lista-dias">
    <article v-for="dia in diasVisibles" :key="dia.fecha" class="tarjeta-dia">
      <span class="nombre-dia">{{ dia.nombreDia }}</span>
      <span class="icono-clima" :title="dia.descripcion">{{ dia.icono }}</span>
      <span class="lluvia">💧 {{ dia.probabilidadLluvia }}%</span>
      <div class="temperaturas-dia">
        <strong>{{ dia.maximaTexto }}</strong>
        <span>{{ dia.minimaTexto }}</span>
      </div>
    </article>
  </div>

  <p v-else class="mensaje-vacio">No hay información del pronóstico de cinco días.</p>
</template>

<style scoped>
.lista-dias {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tarjeta-dia {
  display: grid;
  grid-template-columns: 1fr 50px 70px 1fr;
  align-items: center;
  padding: 12px 16px;
  background: #152c43;
  border-radius: 10px;
}

.nombre-dia {
  color: #dceaf7;
  font-size: 13px;
  text-transform: capitalize;
}

.icono-clima {
  font-size: 24px;
}

.lluvia {
  color: #7cc4f5;
  font-size: 12px;
}

.temperaturas-dia {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  font-size: 13px;
}

.temperaturas-dia strong {
  color: #edf7ff;
}

.temperaturas-dia span {
  color: #91a5bf;
}

.mensaje-vacio {
  color: #91a5bf;
  text-align: center;
  font-size: 13px;
  padding: 25px 10px;
}
</style>
