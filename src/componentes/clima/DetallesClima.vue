<!--
  Proyecto: STORMIX
  Responsable: Miguel Angel Cota Gonzalez
-->
<script setup>
import { computed } from 'vue';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';
import { ICONOS_CLIMA } from '../../utilidades/iconosClima';

const props = defineProps({
  humedad: {
    type: Number,
    default: null,
  },
  velocidadViento: {
    type: Number,
    default: null,
  },
  unidadVientoOrigen: {
    type: String,
    default: 'kmh',
  },
});

const almacenConfig = useAlmacenConfiguracion();

// Convierto y formateo el viento segun la unidad activa en el store
const vientoFormateado = computed(() => {
  return almacenConfig.mostrarViento(
    props.velocidadViento,
    props.unidadVientoOrigen
  );
});

// Dejo la humedad redondeada con su simbolo de porcentaje
const humedadFormateada = computed(() => {
  if (props.humedad === null || props.humedad === undefined) {
    return '--';
  }
  return `${Math.round(Number(props.humedad))}%`;
});
</script>

<template>
  <div class="detalles-clima">
    <div class="dato-detalle">
      <span class="etiqueta">{{ ICONOS_CLIMA.humedad }} Humedad</span>
      <strong class="valor">{{ humedadFormateada }}</strong>
    </div>
    <div class="dato-detalle">
      <span class="etiqueta">{{ ICONOS_CLIMA.viento }} Viento</span>
      <strong class="valor">{{ vientoFormateado }}</strong>
    </div>
  </div>
</template>

<style scoped>
.detalles-clima {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 110px), 1fr));
  gap: clamp(0.55rem, 2.5cqi, 0.85rem);
  margin-top: 1.1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
}

.dato-detalle {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  padding: clamp(0.55rem, 2.5cqi, 0.75rem) clamp(0.65rem, 2.8cqi, 0.9rem);
  border-radius: 12px;
  background-color: rgba(8, 15, 30, 0.55);
  border: 1px solid rgba(96, 165, 250, 0.2);
}

.etiqueta {
  font-size: clamp(0.68rem, 2.2cqi, 0.78rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #93c5fd;
  overflow-wrap: anywhere;
}

.valor {
  font-size: clamp(0.92rem, 3.2cqi, 1.1rem);
  font-weight: 700;
  color: #ffffff;
  overflow-wrap: anywhere;
}
</style>