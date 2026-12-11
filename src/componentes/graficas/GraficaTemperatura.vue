<!--
  Proyecto: STORMIX
  Responsable: Itzayana Yaneth Guillen Suchiapa
  Gráfica de línea: temperatura por hora del día actual (SVG, sin librerías).
-->
<script setup>
import { computed } from 'vue';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';

const props = defineProps({
  horas: { type: Array, default: () => [] },
});

const almacenConfig = useAlmacenConfiguracion();

// Tamaño interno del SVG (se escala al ancho del contenedor).
const ANCHO = 600;
const ALTO = 220;
const MARGEN = { arriba: 26, derecha: 14, abajo: 28, izquierda: 14 };

const puntos = computed(() => {
  const horas = props.horas;
  if (!horas.length) return [];

  // Temperaturas en la unidad activa (°C o °F).
  const valores = horas.map((hora) => almacenConfig.convertirTemperatura(hora.temperatura));
  const minimo = Math.min(...valores) - 1;
  const maximo = Math.max(...valores) + 1;
  const rango = maximo - minimo || 1;

  const anchoUtil = ANCHO - MARGEN.izquierda - MARGEN.derecha;
  const altoUtil = ALTO - MARGEN.arriba - MARGEN.abajo;
  const paso = horas.length > 1 ? anchoUtil / (horas.length - 1) : 0;

  return horas.map((hora, i) => ({
    x: MARGEN.izquierda + i * paso,
    y: MARGEN.arriba + (1 - (valores[i] - minimo) / rango) * altoUtil,
    etiqueta: hora.hora.substring(11, 16),
    texto: almacenConfig.mostrarTemperatura(hora.temperatura),
    esActual: hora.esActual,
    // Etiqueta cada 3 horas para que no se encimen.
    mostrarEtiqueta: i % 3 === 0,
  }));
});

const linea = computed(() =>
  puntos.value.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
);

const area = computed(() => {
  if (!puntos.value.length) return '';
  const base = ALTO - MARGEN.abajo;
  const primero = puntos.value[0];
  const ultimo = puntos.value[puntos.value.length - 1];
  return `${linea.value} L${ultimo.x},${base} L${primero.x},${base} Z`;
});

const puntoActual = computed(() => puntos.value.find((p) => p.esActual));

const resumen = computed(() => {
  if (!puntos.value.length) return '';
  const textos = props.horas.map((h) => h.temperatura);
  return `Temperatura de hoy entre ${almacenConfig.mostrarTemperatura(Math.min(...textos))} y ${almacenConfig.mostrarTemperatura(Math.max(...textos))}.`;
});
</script>

<template>
  <figure v-if="puntos.length" class="grafica">
    <svg :viewBox="`0 0 ${ANCHO} ${ALTO}`" role="img" :aria-label="resumen">
      <defs>
        <linearGradient id="relleno-temperatura" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#29c9d7" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#29c9d7" stop-opacity="0" />
        </linearGradient>
      </defs>

      <path :d="area" fill="url(#relleno-temperatura)" />
      <path :d="linea" fill="none" stroke="#29c9d7" stroke-width="2.5" stroke-linejoin="round" />

      <g v-for="p in puntos" :key="p.etiqueta">
        <circle :cx="p.x" :cy="p.y" r="7" fill="transparent">
          <title>{{ p.etiqueta }} · {{ p.texto }}</title>
        </circle>
        <template v-if="p.mostrarEtiqueta">
          <circle :cx="p.x" :cy="p.y" r="2.5" fill="#29c9d7" />
          <text :x="p.x" :y="p.y - 9" class="valor">{{ p.texto }}</text>
          <text :x="p.x" :y="ALTO - 8" class="eje">{{ p.etiqueta }}</text>
        </template>
      </g>

      <g v-if="puntoActual">
        <line
          :x1="puntoActual.x" :x2="puntoActual.x"
          :y1="MARGEN.arriba - 10" :y2="ALTO - MARGEN.abajo"
          stroke="#fbbf24" stroke-dasharray="3 4" stroke-width="1"
        />
        <circle :cx="puntoActual.x" :cy="puntoActual.y" r="5" fill="#fbbf24" />
      </g>
    </svg>
    <figcaption>Línea amarilla: hora actual. Pasa el cursor por la línea para ver cada hora.</figcaption>
  </figure>

  <p v-else class="mensaje-vacio">Sin datos de temperatura.</p>
</template>

<style scoped>
.grafica {
  margin: 0;
}

svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

text {
  text-anchor: middle;
  font-size: 11px;
}

.valor {
  fill: #edf7ff;
}

.eje {
  fill: #91a5bf;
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
