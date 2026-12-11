<!--
  Proyecto: STORMIX
  Responsable: Miguel Angel Cota Gonzalez
  Hola equipo, aqui les dejo el resumen de como agregar y usar el convertidor de unidades
  (temperatura en °C / °F y viento en km/h / mph) y el verificador/detector de errores
  en STORMIX para que todos trabajemos igual.

  ============================================================================
  1. COMO AGREGAR Y USAR EL CONVERTIDOR (TEMPERATURA °C/°F Y VIENTO km/h/mph)
  ============================================================================

  Paso 1: Importen useAlmacenConfiguracion desde almacenes/almacenConfiguracion.js
  y saquen unidadTemperatura y unidadViento de forma reactiva con storeToRefs.

    import { storeToRefs } from 'pinia';
    import { useAlmacenConfiguracion } from '../almacenes/almacenConfiguracion';

    const almacenConfig = useAlmacenConfiguracion();
    const { unidadTemperatura, unidadViento } = storeToRefs(almacenConfig);

  Paso 2: Pongan botones o selectores en la pagina principal (o donde necesiten)
  que llamen a cambiarUnidadTemperatura() y cambiarUnidadViento() para alternar
  entre 'celsius'/'fahrenheit' y 'kmh'/'mph' (eso ya se guarda solo en localStorage).

    <button type="button" @click="almacenConfig.cambiarUnidadTemperatura()">
      Temp: {{ unidadTemperatura === 'celsius' ? '°C' : '°F' }}
    </button>

    <button type="button" @click="almacenConfig.cambiarUnidadViento()">
      Viento: {{ unidadViento === 'kmh' ? 'km/h' : 'mph' }}
    </button>

  Paso 3: Para mostrar temperaturas o velocidades de viento en sus vistas, tarjetas
  o pronosticos, usen mostrarTemperatura / convertirTemperatura y mostrarViento /
  convertirViento en vez de escribir °C, °F, km/h o mph a mano.

      Ejemplo temperatura: si el dato llego en celsius, se convierte y formatea segun la unidad activa
    const textoTemp = almacenConfig.mostrarTemperatura(tempDato, 'celsius');

      Ejemplo temperatura con unidad de origen dinamica
    const textoTemp2 = almacenConfig.mostrarTemperatura(
      clima.temperatura,
      clima.unidadTemperatura || 'celsius'
    );

      Ejemplo viento: si el dato llego en kmh, se convierte y formatea segun la unidad activa
    const textoViento = almacenConfig.mostrarViento(vientoDato, 'kmh');

      Ejemplo viento con unidad de origen dinamica
    const textoViento2 = almacenConfig.mostrarViento(
      clima.velocidadViento,
      clima.unidadViento || 'kmh'
    );

  Que hay que cuidar para no romper nada en el proyecto:
  - Eviten doble conversion: pasen siempre la unidad real en la que viene el valor
    (no digan 'celsius' si el dato ya vino en 'fahrenheit', ni 'kmh' si ya vino en 'mph').
  - Todos los modulos (clima actual, pronostico por horas/dias, detalles, favoritos)
    deben leer del mismo store para que no quede una parte en °C/km/h y otra en °F/mph.
  - Tengan en cuenta que formatearTemperatura y formatearViento redondean con Math.round(),
    asi que al cambiar de unidad puede variar por +-1 unidad respecto a decimales.

  ============================================================================
  2. COMO AGREGAR Y USAR EL VERIFICADOR / DETECTOR DE ERRORES
  ============================================================================

  Paso 1: En sus servicios o funciones que piden datos (fetch / API), validen si
  faltan datos, revisen que la respuesta sea correcta y lancen un Error con un
  mensaje claro si algo falla.

    if (!respuesta.ok) {
      throw new Error('No se pudo cargar la informacion.');
    }

  Paso 2: En su composable o vista, envuelvan la llamada en try / catch, limpien
  el error antes de iniciar una carga y guarden el mensaje si cae en catch.
  Si usan el flujo de clima general, pueden apoyarse en usarClima() / almacenClima
  (iniciarCarga, guardarClima, guardarError, limpiarEstado y reintentarCarga).

    const errorLocal = ref(null);

    async function cargarModulo() {
      errorLocal.value = null;
      try {
          Aqui va su consulta de datos
      } catch (err) {
        errorLocal.value = err?.message || 'Ocurrio un problema al cargar los datos.';
      }
    }

  Paso 3: Importen EstadoError.vue en su vista y muestrenlo cuando haya error,
  pasandole :mensaje, :mostrar-reintentar y escuchando @reintentar.

    import EstadoError from '../componentes/comunes/EstadoError.vue';

    <EstadoError
      v-if="errorLocal"
      :mensaje="errorLocal"
      :mostrar-reintentar="true"
      @reintentar="cargarModulo"
    />

  Cualquier duda de como conectarlo en su vista me avisan
-->



<script setup>
 //Muestra el mensaje de error y avisa al padre si le dan a reintentar
defineProps({
  mensaje: {
    type: String,
    default: 'Ocurrio un problema al cargar los datos.',
  },
  mostrarReintentar: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['reintentar']);
</script>

<template>
  <div class="estado-error" role="alert">
    <div class="icono-error-wrap" aria-hidden="true">
      <svg
        class="impacto-satelite"
        viewBox="0 0 112 100"
        fill="none"
      >
        <!-- Lineas curvas de movimiento mas a la izquierda -->
        <g
          class="estela-caida"
          stroke="#2563eb"
          stroke-linecap="round"
        >
          <path d="M 22 20 Q 26 28 29 37" stroke-width="2.2" />
          <path d="M 34 17 Q 37 26 38 36" stroke-width="2.4" />
          <path d="M 45 21 Q 46 30 46 38" stroke-width="2" />
          <path d="M 15 28 Q 20 35 24 42" stroke-width="1.8" />
        </g>

        <!-- Piedra un poco mas abajo sobre el satelite -->
        <g
          class="piedra-cayendo"
          stroke="#2563eb"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <polygon
            points="31,45 47,41 57,52 53,66 37,69 27,58"
            stroke-width="2.4"
          />
          <polyline
            points="35,51 44,49 48,56 41,61"
            stroke-width="1.7"
          />
          <line x1="47" y1="41" x2="44" y2="49" stroke-width="1.7" />
        </g>

        <!-- Satelite ubicado debajo de la piedra -->
        <g
          class="satelite-abajo"
          transform="translate(56, 74) rotate(-18)"
          stroke="#2563eb"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <!-- Panel solar izquierdo -->
          <rect x="-28" y="-6" width="15" height="12" rx="1.5" stroke-width="2" />
          <line x1="-23" y1="-6" x2="-23" y2="6" stroke-width="1.5" />
          <line x1="-18" y1="-6" x2="-18" y2="6" stroke-width="1.5" />
          <line x1="-28" y1="0" x2="-13" y2="0" stroke-width="1.5" />

          <!-- Panel solar derecho -->
          <rect x="13" y="-6" width="15" height="12" rx="1.5" stroke-width="2" />
          <line x1="18" y1="-6" x2="18" y2="6" stroke-width="1.5" />
          <line x1="23" y1="-6" x2="23" y2="6" stroke-width="1.5" />
          <line x1="13" y1="0" x2="28" y2="0" stroke-width="1.5" />

          <!-- Conectores de paneles -->
          <line x1="-13" y1="0" x2="-8" y2="0" stroke-width="2" />
          <line x1="8" y1="0" x2="13" y2="0" stroke-width="2" />

          <!-- Cuerpo del satelite -->
          <rect x="-8" y="-7" width="16" height="14" rx="2" stroke-width="2.2" />
          <circle cx="0" cy="0" r="3" stroke-width="1.8" />

          <!-- Antena superior -->
          <path d="M -2 -7 Q 4 -15 11 -11" stroke-width="2" />
          <line x1="4" y1="-13" x2="7" y2="-17" stroke-width="1.6" />
        </g>
      </svg>
    </div>

    <p class="titulo-error">Algo salio mal</p>
    <p class="detalle-error">{{ mensaje }}</p>
    <button
      v-if="mostrarReintentar"
      type="button"
      class="btn-reintentar"
      @click="emit('reintentar')"
    >
      Reintentar
    </button>
  </div>
</template>

<style scoped>
.estado-error {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  container-type: inline-size;
  padding: clamp(0.95rem, 3.5cqi, 1.75rem) clamp(0.75rem, 3.5cqi, 1.5rem);
  border: 1px solid rgba(254, 202, 202, 0.55);
  background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 55%, #1e40af 100%);
  border-radius: 14px;
  text-align: center;
}

.icono-error-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  width: clamp(56px, 28cqi, 104px);
  aspect-ratio: 112 / 100;
  margin: 0 auto clamp(0.45rem, 2cqi, 0.65rem);
}

.impacto-satelite {
  width: 100%;
  height: 100%;
  display: block;
}

.estela-caida {
  transform-box: fill-box;
  transform-origin: center;
  animation: pulsoEstela 1.8s ease-in-out infinite;
}

.piedra-cayendo {
  transform-box: fill-box;
  transform-origin: center;
  animation: caidaPiedra 1.8s ease-in-out infinite;
}

.satelite-abajo {
  transform-box: fill-box;
  transform-origin: center;
  animation: retrocesoSatelite 1.8s ease-in-out infinite;
}

@keyframes pulsoEstela {
  0%, 100% {
    opacity: 0.55;
    transform: translateY(-2px);
  }
  50% {
    opacity: 1;
    transform: translateY(2px);
  }
}

@keyframes caidaPiedra {
  0%, 100% {
    transform: translateY(-2px) rotate(-4deg);
  }
  50% {
    transform: translateY(2px) rotate(2deg);
  }
}

@keyframes retrocesoSatelite {
  0%, 100% {
    transform: translate(56px, 74px) rotate(-18deg);
  }
  50% {
    transform: translate(56px, 77px) rotate(-22deg);
  }
}

.titulo-error {
  font-weight: 700;
  color: #ffe4e6;
  margin: 0 0 0.35rem;
  font-size: clamp(0.92rem, 3.2cqi, 1.08rem);
  overflow-wrap: anywhere;
}

.detalle-error {
  margin: 0;
  color: #ede9fe;
  font-size: clamp(0.78rem, 2.6cqi, 0.92rem);
  overflow-wrap: anywhere;
}

.btn-reintentar {
  margin-top: clamp(0.65rem, 2.5cqi, 1rem);
  padding: 0.55rem 1.15rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;
  background: linear-gradient(135deg, #8b5cf6, #2563eb);
  color: #ffffff;
  font-weight: 600;
  font-size: clamp(0.78rem, 2.5cqi, 0.9rem);
  max-width: 100%;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.1s ease;
}

.btn-reintentar:hover {
  opacity: 0.92;
}

.btn-reintentar:active {
  transform: scale(0.98);
}
</style>