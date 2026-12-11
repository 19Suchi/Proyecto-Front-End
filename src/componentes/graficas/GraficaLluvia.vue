<!--
  Proyecto: STORMIX
  Responsable: Itzayana Yaneth Guillen Suchiapa
  Gráfica de barras: probabilidad de lluvia por hora del día actual.
-->
<script setup>
import { computed } from 'vue';

const props = defineProps({
  horas: { type: Array, default: () => [] },
});

const barras = computed(() =>
  props.horas.map((hora, i) => ({
    clave: hora.hora,
    etiqueta: hora.hora.substring(11, 16),
    valor: Number(hora.probabilidadLluvia || 0),
    esActual: hora.esActual,
    mostrarEtiqueta: i % 3 === 0,
  }))
);

const maximo = computed(() => Math.max(0, ...barras.value.map((b) => b.valor)));
</script>

<template>
  <figure v-if="barras.length" class="grafica">
    <div
      class="barras"
      role="img"
      :aria-label="`Probabilidad de lluvia de hoy: máximo ${maximo}%.`"
    >
      <div
        v-for="barra in barras"
        :key="barra.clave"
        class="columna"
        :class="{ actual: barra.esActual }"
        :title="`${barra.etiqueta} · ${barra.valor}%`"
      >
        <span class="valor">{{ barra.mostrarEtiqueta ? `${barra.valor}%` : '' }}</span>
        <div class="pista">
          <div class="barra" :style="{ height: `${Math.max(2, barra.valor)}%` }"></div>
        </div>
        <span class="eje">{{ barra.mostrarEtiqueta ? barra.etiqueta : '' }}</span>
      </div>
    </div>
    <figcaption v-if="maximo === 0">No se espera lluvia hoy.</figcaption>
    <figcaption v-else>Barra resaltada: hora actual.</figcaption>
  </figure>

  <p v-else class="mensaje-vacio">Sin datos de precipitación.</p>
</template>

<style scoped>
.grafica {
  margin: 0;
}

.barras {
  display: flex;
  align-items: stretch;
  gap: 3px;
  height: 200px;
}

.columna {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.pista {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  background: #1a344c;
  border-radius: 4px;
  overflow: hidden;
}

.barra {
  width: 100%;
  background: linear-gradient(180deg, #38bdf8, #2563eb);
  border-radius: 4px;
  transition: height 0.3s ease;
}

.actual .barra {
  background: #fbbf24;
}

.valor,
.eje {
  height: 13px;
  font-size: 10px;
  white-space: nowrap;
}

.valor {
  color: #edf7ff;
}

.eje {
  color: #91a5bf;
}

figcaption {
  margin-top: 10px;
  color: #6f86a1;
  font-size: 11px;
}

.mensaje-vacio {
  color: #91a5bf;
  text-align: center;
  font-size: 13px;
  padding: 25px 10px;
}
</style>
