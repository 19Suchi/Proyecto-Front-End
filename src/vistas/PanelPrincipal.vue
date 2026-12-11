<!--
  Proyecto: STORMIX
  Responsable: Itzayana Yaneth Guillen Suchiapa
  Vista de inicio: bienvenida y resumen del clima de la última ciudad consultada.
-->
<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

import { useAlmacenClima } from '../almacenes/almacenClima';
import { useAlmacenConfiguracion } from '../almacenes/almacenConfiguracion';
import { obtenerInfoClima } from '../utilidades/iconosClima';

const router = useRouter();
const almacenClima = useAlmacenClima();
const almacenConfiguracion = useAlmacenConfiguracion();

const { climaActual, ciudadActiva } = storeToRefs(almacenClima);

const nombreCiudad = computed(() => ciudadActiva.value?.nombre || 'Sin ciudad seleccionada');
const nombrePais = computed(() => ciudadActiva.value?.pais || '');

const informacionClima = computed(() => {
  if (!climaActual.value) return null;
  return obtenerInfoClima(climaActual.value.codigoClima, climaActual.value.esNoche);
});

// Los datos vienen en °C y km/h; se convierten a la unidad elegida al mostrar.
const temperaturaActual = computed(() =>
  climaActual.value ? almacenConfiguracion.mostrarTemperatura(climaActual.value.temperatura) : '--'
);

const sensacionTermica = computed(() =>
  climaActual.value ? almacenConfiguracion.mostrarTemperatura(climaActual.value.sensacionTermica) : '--'
);

const humedadActual = computed(() =>
  climaActual.value ? `${Math.round(climaActual.value.humedad)}%` : '--'
);

const vientoActual = computed(() =>
  climaActual.value ? almacenConfiguracion.mostrarViento(climaActual.value.velocidadViento) : '--'
);

function verPronostico() {
  router.push('/pronostico');
}

// App.vue abre el buscador cuando ve ?buscar=1 en la dirección.
function abrirBuscador() {
  router.push({ query: { buscar: '1' } });
}
</script>

<template>
<div class="vista-inicio">

  <section class="bienvenida">
    <span class="texto-superior">
      TU CLIMA, EN UN SOLO LUGAR
    </span>

    <h2>Bienvenido a STORMIX</h2>

    <p>
      Consulta las condiciones meteorológicas, explora el
      pronóstico y mantente al tanto del clima de tus ciudades.
    </p>

    <button
      class="boton-pronostico"
      @click="verPronostico"
    >
      Ver pronóstico
    </button>
  </section>

  <!-- Resumen del clima. -->
  <section class="resumen-clima">

    <div class="encabezado-resumen">
      <div>
        <span class="texto-superior">RESUMEN METEOROLÓGICO</span>
        <h2>Tu clima de hoy</h2>
      </div>

      <span class="punto-estado"></span>
    </div>

    <!-- Cuando ya existe una ciudad consultada. -->
    <div v-if="climaActual" class="contenido-resumen">

      <div class="resumen-principal">
        <div>
          <span class="ubicacion-resumen">UBICACIÓN ACTUAL</span>
          <h3>{{ nombreCiudad }}</h3>
          <p>{{ nombrePais }}</p>
        </div>

        <div class="temperatura-resumen">
          <span class="icono-resumen">
            {{ informacionClima?.icono || '🌤️' }}
          </span>

          <strong>{{ temperaturaActual }}</strong>
        </div>
      </div>

      <p class="descripcion-resumen">
        {{ informacionClima?.descripcion || 'Condiciones meteorológicas actuales' }}
      </p>

      <div class="detalles-resumen">
        <article>
          <span>Sensación térmica</span>
          <strong>{{ sensacionTermica }}</strong>
        </article>

        <article>
          <span>Humedad</span>
          <strong>{{ humedadActual }}</strong>
        </article>

        <article>
          <span>Viento</span>
          <strong>{{ vientoActual }}</strong>
        </article>
      </div>

      <button
        class="boton-secundario"
        @click="verPronostico"
      >
        Consultar pronóstico completo
      </button>
    </div>

    <!-- Cuando todavía no se consulta ninguna ciudad. -->
    <div v-else class="resumen-vacio">
      <span class="icono-vacio">🌤️</span>

      <h3>Aún no tienes una ciudad consultada</h3>

      <p>
        Utiliza el buscador para conocer el clima de tu ciudad
        y aquí aparecerá un resumen con sus condiciones actuales.
      </p>

      <button
        class="boton-pronostico"
        @click="abrirBuscador"
      >
        Buscar una ciudad
      </button>
    </div>

  </section>
</div>
</template>

<style scoped>
/* Bienvenida de Inicio. */
.vista-inicio {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.bienvenida {
  min-height: 280px;
  padding: 38px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  background: linear-gradient(135deg, #122b45, #102039);
  border: 1px solid rgba(39, 201, 223, 0.12);
  border-radius: 18px;
}

.bienvenida h2 {
  margin-top: 18px;
  font-size: clamp(28px, 4vw, 42px);
}

.bienvenida p {
  max-width: 550px;
  margin-top: 14px;
  color: #a5b8ce;
  line-height: 1.7;
  font-size: 14px;
}

.boton-pronostico,
.boton-secundario {
  margin-top: 24px;
  padding: 12px 20px;
  border: 0;
  border-radius: 9px;
  background: #27c9df;
  color: #071827;
  font-weight: bold;
  cursor: pointer;
}

.boton-pronostico:hover,
.boton-secundario:hover {
  background: #62e2ef;
}

/* Resumen meteorológico. */
.resumen-clima {
  padding: 25px;
  border-radius: 16px;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
}

.encabezado-resumen {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.encabezado-resumen h2 {
  margin-top: 8px;
  font-size: 20px;
}

.punto-estado {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #2dd4bf;
  box-shadow: 0 0 12px rgba(45, 212, 191, 0.6);
}

.resumen-principal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.ubicacion-resumen {
  color: #91a5bf;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.resumen-principal h3 {
  margin-top: 8px;
  font-size: 25px;
}

.resumen-principal p {
  margin-top: 5px;
  color: #91a5bf;
  font-size: 13px;
}

.temperatura-resumen {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icono-resumen {
  font-size: 42px;
}

.temperatura-resumen strong {
  font-size: 38px;
}

.descripcion-resumen {
  margin-top: 16px;
  color: #29c9d7;
  font-size: 14px;
}

.detalles-resumen {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 24px;
}

.detalles-resumen article {
  padding: 17px;
  border-radius: 10px;
  background: #152c43;
}

.detalles-resumen span,
.detalles-resumen strong {
  display: block;
}

.detalles-resumen span {
  color: #91a5bf;
  font-size: 11px;
  margin-bottom: 8px;
  text-transform: capitalize;
}

.detalles-resumen strong {
  font-size: 17px;
}

.resumen-vacio {
  padding: 25px 10px;
  text-align: center;
}

.icono-vacio {
  font-size: 40px;
}

.resumen-vacio h3 {
  margin-top: 14px;
  font-size: 18px;
}

.resumen-vacio p {
  max-width: 500px;
  margin: 10px auto 0;
  color: #91a5bf;
  line-height: 1.6;
  font-size: 13px;
}

@media (max-width: 768px) {
  .bienvenida {
    padding: 25px;
  }

  .resumen-principal {
    align-items: flex-start;
    flex-direction: column;
  }

  .detalles-resumen {
    grid-template-columns: 1fr;
  }
}
</style>
