<script setup>
// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Componente: tarjeta de ciudad favorita con información meteorológica.

import { computed } from 'vue'
import {
  MapPin,
  CloudSun,
  Trash2,
  ArrowRight,
  Droplets,
  Wind,
  ThermometerSun
} from 'lucide-vue-next'

import { obtenerInfoClima } from '../../utilidades/iconosClima'
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion'

const almacenConfig = useAlmacenConfiguracion()

// Recibir los datos de la ciudad y su clima.
const props = defineProps({
  ciudad: {
    type: Object,
    required: true
  },
  clima: {
    type: Object,
    default: null
  }
})

// Eventos enviados a la vista principal.
const emitir = defineEmits([
  'consultar',
  'eliminar',
  'reintentar'
])

// Obtener la información meteorológica.
const datosClima = computed(() => props.clima?.datos || null)

// Obtener el icono y la descripción según el código meteorológico.
const informacionClima = computed(() => {
  if (!datosClima.value) return null

  return obtenerInfoClima(
    datosClima.value.codigoClima,
    datosClima.value.esNoche
  )
})

// Los datos llegan en °C y km/h; se convierten a la unidad activa al mostrar.
const temperatura = computed(() =>
  datosClima.value ? almacenConfig.mostrarTemperatura(datosClima.value.temperatura) : '--'
)

const sensacionTermica = computed(() =>
  datosClima.value ? almacenConfig.mostrarTemperatura(datosClima.value.sensacionTermica) : '--'
)

const humedad = computed(() =>
  datosClima.value ? `${Math.round(datosClima.value.humedad)}%` : '--'
)

const viento = computed(() =>
  datosClima.value ? almacenConfig.mostrarViento(datosClima.value.velocidadViento) : '--'
)

// Abrir el pronóstico de la ciudad.
function consultar() {
  emitir('consultar', props.ciudad)
}

// Eliminar la ciudad de favoritos.
function eliminar() {
  emitir('eliminar', props.ciudad.id)
}
</script>

<template>
  <article class="tarjeta-ciudad">

    <!-- Identificación de la ciudad. -->
    <div class="encabezado-tarjeta">

      <div class="icono-ciudad">
        <span>
          {{ informacionClima?.icono || '🌤️' }}
        </span>
      </div>

      <div class="informacion-ciudad">
        <h3>{{ ciudad.nombre }}</h3>

        <p>
          <MapPin :size="14" />
          {{ ciudad.pais || 'País no disponible' }}
        </p>
      </div>

      <!-- Temperatura principal. -->
      <div class="temperatura-ciudad">
        <strong>{{ temperatura }}</strong>

        <span v-if="informacionClima">
          {{ informacionClima.descripcion }}
        </span>

        <span v-else-if="clima?.cargando">
          Consultando clima...
        </span>

        <span v-else-if="clima?.error">
          Datos no disponibles
        </span>

        <span v-else>
          Esperando información...
        </span>
      </div>

    </div>

    <!-- Información meteorológica adicional. -->
    <div class="detalles-clima">

      <div class="detalle">
        <ThermometerSun :size="17" />
        <div>
          <span>Sensación térmica</span>
          <strong>{{ sensacionTermica }}</strong>
        </div>
      </div>

      <div class="detalle">
        <Droplets :size="17" />
        <div>
          <span>Humedad</span>
          <strong>{{ humedad }}</strong>
        </div>
      </div>

      <div class="detalle">
        <Wind :size="17" />
        <div>
          <span>Viento</span>
          <strong>{{ viento }}</strong>
        </div>
      </div>

    </div>

    <!-- Mensaje de error de consulta. -->
    <p v-if="clima?.error" class="mensaje-error">
      {{ clima.error }}
      <button type="button" class="boton-reintentar" @click="emitir('reintentar')">
        Reintentar
      </button>
    </p>

    <!-- Botones de acciones. -->
    <div class="acciones">

      <button
        class="boton-consultar"
        @click="consultar"
      >
        Consultar pronóstico
        <ArrowRight :size="15" />
      </button>

      <button
        class="boton-eliminar"
        title="Quitar de favoritos"
        aria-label="Quitar de favoritos"
        @click="eliminar"
      >
        <Trash2 :size="17" />
      </button>

    </div>

  </article>
</template>

<style scoped>
.tarjeta-ciudad {
  width: 100%;
  padding: 20px;
  background: #14243a;
  border: 1px solid #263b55;
  border-radius: 15px;
  transition: border-color 0.2s, transform 0.2s;
}

.tarjeta-ciudad:hover {
  border-color: #19c5c1;
  transform: translateY(-2px);
}

/* Encabezado con nombre y temperatura. */
.encabezado-tarjeta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icono-ciudad {
  width: 55px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #35d5d0;
  background: #193b4b;
  border-radius: 13px;
}

.icono-ciudad span {
  font-size: 29px;
}

.informacion-ciudad {
  flex: 1;
  min-width: 0;
}

.informacion-ciudad h3 {
  margin: 0 0 6px;
  color: #f1f6fc;
  font-size: 17px;
}

.informacion-ciudad p {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0;
  color: #91a6bd;
  font-size: 13px;
}

.temperatura-ciudad {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}

.temperatura-ciudad strong {
  color: #f1f6fc;
  font-size: 30px;
}

.temperatura-ciudad span {
  max-width: 180px;
  margin-top: 3px;
  color: #35d5d0;
  font-size: 12px;
}

/* Detalles meteorológicos. */
.detalles-clima {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 22px;
}

.detalle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px;
  color: #35d5d0;
  background: #192f47;
  border-radius: 10px;
}

.detalle div {
  min-width: 0;
}

.detalle span,
.detalle strong {
  display: block;
}

.detalle span {
  margin-bottom: 5px;
  color: #91a6bd;
  font-size: 11px;
}

.detalle strong {
  color: #f1f6fc;
  font-size: 14px;
}

/* Mensaje de error. */
.boton-reintentar {
  margin-left: 8px;
  padding: 0;
  border: 0;
  background: none;
  color: #27c9df;
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.mensaje-error {
  margin-top: 14px;
  color: #ff9999;
  font-size: 12px;
}

/* Botones de acciones. */
.acciones {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 9px;
  margin-top: 18px;
}

.boton-consultar,
.boton-eliminar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: none;
  border-radius: 9px;
  cursor: pointer;
}

.boton-consultar {
  padding: 10px 14px;
  color: #071c2b;
  background: #35d5d0;
  font-weight: 600;
}

.boton-eliminar {
  width: 38px;
  height: 38px;
  color: #ff8585;
  background: #402936;
}

.boton-consultar:hover {
  background: #66e5df;
}

.boton-eliminar:hover {
  background: #633442;
}

/* Adaptación a pantallas pequeñas. */
@media (max-width: 650px) {
  .encabezado-tarjeta {
    flex-wrap: wrap;
  }

  .temperatura-ciudad {
    margin-left: auto;
  }

  .detalles-clima {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 400px) {
  .temperatura-ciudad {
    width: 100%;
    align-items: flex-start;
    text-align: left;
  }
}
</style>