<!--
  Proyecto: STORMIX
  Responsable: Miguel Angel Cota Gonzalez
-->
<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useAlmacenClima } from '../../almacenes/almacenClima';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';
import { obtenerInfoClima } from '../../utilidades/iconosClima';
import EstadoCarga from '../comunes/EstadoCarga.vue';
import EstadoError from '../comunes/EstadoError.vue';
import EstadoVacio from '../comunes/EstadoVacio.vue';
import DetallesClima from './DetallesClima.vue';

const props = defineProps({
  // Pueden mandarme clima y ciudad por props o dejarlo vacio para que lea directo del store
  clima: {
    type: Object,
    default: null,
  },
  ciudad: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['reintentar']);

const almacenClima = useAlmacenClima();
const almacenConfig = useAlmacenConfiguracion();

const { climaActual, ciudadActiva, cargando, error, sinResultados } =
  storeToRefs(almacenClima);
const { unidadTemperatura, unidadViento } = storeToRefs(almacenConfig);

// Si me pasan datos por props los uso; si no, agarro los del store de Pinia
const datosMostrar = computed(() => props.clima || climaActual.value);
const ciudadMostrar = computed(() => props.ciudad || ciudadActiva.value);

// Saco el icono, la descripcion y la clase CSS segun el codigo del clima
const infoClima = computed(() => {
  const actual = datosMostrar.value;
  return obtenerInfoClima(actual?.codigoClima, Boolean(actual?.esNoche));
});

// Convierto y formateo la temperatura y sensacion termica segun la unidad que este activa
const temperaturaTexto = computed(() => {
  const actual = datosMostrar.value;
  if (!actual) return '--';
  return almacenConfig.mostrarTemperatura(
    actual.temperatura,
    actual.unidadTemperatura || 'celsius'
  );
});

const sensacionTexto = computed(() => {
  const actual = datosMostrar.value;
  if (!actual) return '--';
  return almacenConfig.mostrarTemperatura(
    actual.sensacionTermica,
    actual.unidadTemperatura || 'celsius'
  );
});
</script>

<template>
  <section class="clima-actual">
    <!-- Botones para cambiar entre °C/°F y km/h/mph en toda la aplicacion -->
    <div class="barra-unidades">
      <button
        type="button"
        class="chip-unidad"
        @click="almacenConfig.cambiarUnidadTemperatura()"
      >
        Temp: <strong>{{ unidadTemperatura === 'celsius' ? '°C' : '°F' }}</strong>
      </button>
      <button
        type="button"
        class="chip-unidad"
        @click="almacenConfig.cambiarUnidadViento()"
      >
        Viento: <strong>{{ unidadViento === 'kmh' ? 'km/h' : 'mph' }}</strong>
      </button>
    </div>

    <!-- Estados de cargando, error y vacio -->
    <EstadoCarga v-if="cargando && !datosMostrar" />
    <EstadoError
      v-else-if="error && !datosMostrar"
      :mensaje="error"
      @reintentar="emit('reintentar')"
    />
    <EstadoVacio v-else-if="sinResultados && !datosMostrar" />

    <!-- Tarjeta principal cuando ya tenemos los datos del clima -->
    <div v-else-if="datosMostrar" class="tarjeta-clima">
      <div v-if="ciudadMostrar" class="encabezado-ciudad">
        <h2 class="nombre-ciudad">{{ ciudadMostrar.nombre }}</h2>
        <span v-if="ciudadMostrar.pais" class="pais-ciudad">{{ ciudadMostrar.pais }}</span>
      </div>

      <div class="cuerpo-clima">
        <!-- Icono correspondiente al codigo del clima -->
        <span
          class="insignia-clima"
          :class="infoClima.clase"
          role="img"
          :aria-label="infoClima.descripcion"
        >
          {{ infoClima.icono }}
        </span>

        <div class="info-principal">
          <p class="temp-principal">{{ temperaturaTexto }}</p>
          <p class="descripcion">{{ infoClima.descripcion }}</p>
          <p class="sensacion">Sensacion termica: {{ sensacionTexto }}</p>
        </div>
      </div>

      <!-- Humedad y viento -->
      <DetallesClima
        :humedad="datosMostrar.humedad"
        :velocidad-viento="datosMostrar.velocidadViento"
        :unidad-viento-origen="datosMostrar.unidadViento || 'kmh'"
      />
    </div>
  </section>
</template>

<style scoped>
.clima-actual {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  container-type: inline-size;
  background: linear-gradient(135deg, #132242 0%, #0d172c 60%, #161536 100%);
  border: 1px solid rgba(96, 165, 250, 0.25);
  border-radius: 18px;
  padding: clamp(0.9rem, 3.5cqi, 1.5rem);
  box-shadow: 0 14px 30px -10px rgba(37, 99, 235, 0.25);
  color: #f8fafc;
}

.barra-unidades {
  display: flex;
  gap: 0.5rem;
  margin-bottom: clamp(0.85rem, 3cqi, 1.25rem);
  flex-wrap: wrap;
}

.chip-unidad {
  padding: 0.42rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(129, 140, 248, 0.35);
  background-color: rgba(15, 23, 42, 0.65);
  color: #e2e8f0;
  font-size: clamp(0.75rem, 2.4cqi, 0.85rem);
  cursor: pointer;
  transition: all 0.2s ease;
}

.chip-unidad:hover {
  border-color: #38bdf8;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(37, 99, 235, 0.35));
}

.chip-unidad strong {
  color: #38bdf8;
}

.tarjeta-clima {
  min-width: 0;
}

.encabezado-ciudad {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
}

.nombre-ciudad {
  margin: 0;
  font-size: clamp(1.05rem, 4cqi, 1.35rem);
  font-weight: 700;
  color: #ffffff;
  overflow-wrap: anywhere;
}

.pais-ciudad {
  font-size: clamp(0.74rem, 2.4cqi, 0.82rem);
  font-weight: 600;
  color: #93c5fd;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(37, 99, 235, 0.3));
  border: 1px solid rgba(96, 165, 250, 0.3);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  overflow-wrap: anywhere;
}

.cuerpo-clima {
  display: flex;
  align-items: center;
  gap: clamp(0.7rem, 3cqi, 1.15rem);
  margin: clamp(0.85rem, 3cqi, 1.15rem) 0;
  flex-wrap: wrap;
  min-width: 0;
}

.insignia-clima {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(48px, 18cqi, 70px);
  height: clamp(48px, 18cqi, 70px);
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.22), rgba(56, 189, 248, 0.25));
  border: 1px solid rgba(129, 140, 248, 0.4);
  font-size: clamp(1.45rem, 6.5cqi, 2.15rem);
  line-height: 1;
  flex-shrink: 0;
}

.info-principal {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1 1 130px;
}

.temp-principal {
  font-size: clamp(1.55rem, 7cqi, 2.4rem);
  font-weight: 800;
  line-height: 1.1;
  background: linear-gradient(90deg, #ffffff, #7dd3fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.descripcion {
  margin: 0.35rem 0 0.15rem;
  font-size: clamp(0.84rem, 2.8cqi, 1rem);
  font-weight: 600;
  color: #e2e8f0;
  overflow-wrap: anywhere;
}

.sensacion {
  margin: 0;
  font-size: clamp(0.76rem, 2.5cqi, 0.88rem);
  color: #94a3b8;
  overflow-wrap: anywhere;
}

@container (max-width: 240px) {
  .cuerpo-clima {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>