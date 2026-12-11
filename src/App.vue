<script setup>
// Proyecto: STORMIX
// Aplicación principal: barra lateral, encabezado, buscador y vistas del router.

import { ref, computed, watch } from 'vue';
import { useRoute, useRouter, RouterView } from 'vue-router';

import BarraLateral from './componentes/distribucion/BarraLateral.vue';
import BuscadorCiudades from './componentes/buscador/BuscadorCiudades.vue';
import SelectorUnidades from './componentes/configuracion/SelectorUnidades.vue';
import { usarNavegacion } from './composables/usarNavegacion';

const ruta = useRoute();
const router = useRouter();
const { abrirCiudad } = usarNavegacion();

// Rutas de cada opción de la barra lateral.
const RUTAS_SECCION = {
  Inicio: '/',
  'Pronóstico': '/pronostico',
  'Mis ciudades': '/ciudades',
  Favoritos: '/favoritos',
};

const mostrarBuscador = ref(false);

const seccionActiva = computed(() => ruta.meta.seccion || 'Inicio');
const titulo = computed(() => ruta.meta.titulo || 'STORMIX');

function cambiarSeccion(nombre) {
  mostrarBuscador.value = false;
  router.push(RUTAS_SECCION[nombre] || '/');
}

// El botón de la barra lateral abre y cierra el buscador.
function alternarBusqueda() {
  mostrarBuscador.value = !mostrarBuscador.value;
}

// Al elegir una sugerencia se abre su ruta dinámica.
function seleccionarCiudad(ciudad) {
  mostrarBuscador.value = false;
  abrirCiudad(ciudad);
}

// Otras vistas pueden pedir abrir el buscador con ?buscar=1.
watch(
  () => ruta.query.buscar,
  (valor) => {
    if (valor) {
      mostrarBuscador.value = true;
      const { buscar, ...resto } = ruta.query;
      router.replace({ query: resto });
    }
  }
);
</script>

<template>
  <div class="aplicacion">
    <BarraLateral
      :seccion-activa="seccionActiva"
      :busqueda-activa="mostrarBuscador"
      @cambiar-seccion="cambiarSeccion"
      @activar-busqueda="alternarBusqueda"
    />

    <main class="contenido-principal">
      <header class="encabezado">
        <div>
          <span class="texto-superior">STORMIX · WEATHER EXPERIENCE</span>
          <h1>{{ titulo }}</h1>
        </div>

        <SelectorUnidades />
      </header>

      <div v-if="mostrarBuscador" class="buscador-superior">
        <BuscadorCiudades
          enfocar
          @seleccionar-ciudad="seleccionarCiudad"
          @cerrar="mostrarBuscador = false"
        />
      </div>

      <section class="contenido-vista">
        <RouterView />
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
}

.encabezado {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 22px;
  margin-bottom: 28px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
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

.buscador-superior {
  width: 100%;
  max-width: 650px;
  margin: -8px 0 28px;
  position: relative;
  z-index: 50;
}

@media (max-width: 768px) {
  .contenido-principal {
    margin-left: 0;
    padding: 22px 16px;
  }
}
</style>
