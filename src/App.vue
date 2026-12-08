
<script setup>
import { ref } from 'vue'
import BarraLateral from './componentes/distribucion/BarraLateral.vue'
import DashboardInicio from './componentes/vistas/DashboardInicio.vue'

const seccionActiva = ref('Inicio')

function cambiarSeccion(nombre) {
  seccionActiva.value = nombre
}

function activarBusqueda() {
  console.log('Buscador activado')
}
</script>

<template>
  <div class="aplicacion">

    <BarraLateral
      :seccion-activa="seccionActiva"
      @cambiar-seccion="cambiarSeccion"
      @activar-busqueda="activarBusqueda"
    />

    <main class="contenido-principal">

      <header class="encabezado">
        <div>
          <span class="texto-superior">STORMIX · WEATHER EXPERIENCE</span>
          <h1>{{ seccionActiva }}</h1>
        </div>
      </header>

      <section class="contenido-vista">

        <DashboardInicio v-if="seccionActiva === 'Inicio'" />

        <div v-else class="vista-pendiente">
          <h2>{{ seccionActiva }}</h2>
          <p>Estamos preparando esta sección.</p>
        </div>

      </section>

    </main>
  </div>
</template>

<style>
.aplicacion {
  min-height: 100vh;
  background: #0b1728;
  color: #edf7ff;
}

.contenido-principal {
  margin-left: 255px;
  min-height: 100vh;
  padding: 32px 38px;
  background: #0b1728;
}

.encabezado {
  padding-bottom: 22px;
  margin-bottom: 28px;
  border-bottom: 1px solid rgba(255,255,255,.07);
}

.texto-superior {
  color: #27c9df;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: bold;
}

.encabezado h1 {
  margin-top: 9px;
  font-size: 27px;
}

.vista-pendiente {
  padding: 30px;
  background: #12243a;
  border-radius: 14px;
}

.vista-pendiente p {
  color: #91a5bf;
  margin-top: 10px;
}

@media (max-width: 768px) {
  .contenido-principal {
    margin-left: 0;
    padding: 22px 16px;
  }
}
</style>
