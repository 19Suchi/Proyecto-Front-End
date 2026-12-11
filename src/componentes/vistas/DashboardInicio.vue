<script setup>
// Proyecto: STORMIX
// Panel de pronóstico meteorológico de la ciudad activa.

import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { CloudRain, Sun, CalendarDays, Clock3, Wind, Droplets, Thermometer } from 'lucide-vue-next'

import { useAlmacenClima } from '../../almacenes/almacenClima'
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion'
import ClimaActual from '../clima/ClimaActual.vue'
import PronosticoHoras from '../pronostico/PronosticoHoras.vue'
import PronosticoCincoDias from '../pronostico/PronosticoCincoDias.vue'
import GraficaTemperatura from '../graficas/GraficaTemperatura.vue'
import GraficaLluvia from '../graficas/GraficaLluvia.vue'

const almacenClima = useAlmacenClima()
const almacenConfiguracion = useAlmacenConfiguracion()

const { climaActual, ciudadActiva, pronosticoHoras, pronosticoDias } = storeToRefs(almacenClima)

const nombreCiudad = computed(() => ciudadActiva.value?.nombre || 'tu ciudad')

// Probabilidad de lluvia de la hora actual.
const lluviaActual = computed(() => {
  const hora = pronosticoHoras.value.find(h => h.esActual) || pronosticoHoras.value[0]
  return hora ? `${hora.probabilidadLluvia}%` : '--'
})

const vientoActual = computed(() =>
  climaActual.value ? almacenConfiguracion.mostrarViento(climaActual.value.velocidadViento) : '--'
)

// Máxima y mínima de hoy.
const extremosHoy = computed(() => {
  const hoy = pronosticoDias.value[0]
  if (!hoy) return '--'
  return `${almacenConfiguracion.mostrarTemperatura(hoy.temperaturaMaxima)} / ${almacenConfiguracion.mostrarTemperatura(hoy.temperaturaMinima)}`
})
</script>

<template>
  <div class="dashboard">

    <!-- Encabezado del pronóstico -->
    <section class="encabezado-pronostico">
      <span class="etiqueta">INFORMACIÓN METEOROLÓGICA</span>
      <h2>Pronóstico del clima</h2>
      <p>Condiciones actuales, las horas de hoy y los próximos días en {{ nombreCiudad }}.</p>
    </section>

    <!-- Clima actual -->
    <ClimaActual />

    <!-- Indicadores -->
    <section class="indicadores">
      <article class="tarjeta-indicador">
        <div class="icono-indicador humedad"><Droplets :size="22" /></div>
        <div>
          <span>Probabilidad de lluvia ahora</span>
          <strong>{{ lluviaActual }}</strong>
        </div>
      </article>

      <article class="tarjeta-indicador">
        <div class="icono-indicador viento"><Wind :size="22" /></div>
        <div>
          <span>Velocidad del viento</span>
          <strong>{{ vientoActual }}</strong>
        </div>
      </article>

      <article class="tarjeta-indicador">
        <div class="icono-indicador ubicacion"><Thermometer :size="22" /></div>
        <div>
          <span>Máxima / mínima de hoy</span>
          <strong>{{ extremosHoy }}</strong>
        </div>
      </article>
    </section>

    <!-- Pronóstico por horas del día actual -->
    <section class="panel">
      <div class="encabezado-panel">
        <div>
          <span class="etiqueta">HOY, HORA POR HORA</span>
          <h2>Pronóstico por horas</h2>
        </div>
        <Clock3 :size="23" />
      </div>
      <PronosticoHoras :horas="pronosticoHoras" />
    </section>

    <!-- Pronóstico de cinco días -->
    <section class="panel">
      <div class="encabezado-panel">
        <div>
          <span class="etiqueta">PLANEA TU SEMANA</span>
          <h2>Pronóstico de 5 días</h2>
        </div>
        <CalendarDays :size="23" />
      </div>
      <PronosticoCincoDias :dias="pronosticoDias" />
    </section>

    <!-- Gráficas -->
    <section class="contenedor-graficas">
      <article class="panel panel-grafica">
        <div class="encabezado-panel">
          <div>
            <span class="etiqueta">EVOLUCIÓN DEL CLIMA</span>
            <h2>Temperatura por hora</h2>
          </div>
          <Sun :size="23" />
        </div>
        <GraficaTemperatura :horas="pronosticoHoras" />
      </article>

      <article class="panel panel-grafica">
        <div class="encabezado-panel">
          <div>
            <span class="etiqueta">PRECIPITACIÓN</span>
            <h2>Probabilidad de lluvia</h2>
          </div>
          <CloudRain :size="23" />
        </div>
        <GraficaLluvia :horas="pronosticoHoras" />
      </article>
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  color: #edf7ff;
}

.encabezado-pronostico {
  padding: 24px;
  border-radius: 15px;
  background: linear-gradient(115deg, #142e49, #102238);
  border: 1px solid rgba(39, 201, 223, 0.15);
}

.encabezado-pronostico h2 {
  margin-top: 9px;
  font-size: 23px;
}

.encabezado-pronostico p {
  margin-top: 8px;
  color: #91a5bf;
  font-size: 13px;
  line-height: 1.6;
}

.etiqueta {
  color: #29c9d7;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

.panel {
  padding: 22px;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
  border-radius: 15px;
}

.encabezado-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
  color: #29c9d7;
}

.encabezado-panel h2 {
  color: #edf7ff;
  font-size: 17px;
  margin-top: 7px;
}

.indicadores {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.tarjeta-indicador {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 19px;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
  border-radius: 14px;
  min-width: 0;
}

.icono-indicador {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 45px;
  height: 45px;
  border-radius: 12px;
}

.humedad {
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
}

.viento {
  color: #2dd4bf;
  background: rgba(45, 212, 191, 0.12);
}

.ubicacion {
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.12);
}

.tarjeta-indicador span,
.tarjeta-indicador strong {
  display: block;
}

.tarjeta-indicador span {
  color: #91a5bf;
  font-size: 11px;
  margin-bottom: 6px;
}

.tarjeta-indicador strong {
  color: #edf7ff;
  font-size: 17px;
}

.contenedor-graficas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 18px;
}

.panel-grafica {
  min-width: 0;
}

@media (max-width: 1000px) {
  .indicadores {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 650px) {
  .contenedor-graficas {
    grid-template-columns: 1fr;
  }

  .panel {
    padding: 16px;
  }
}
</style>