<script setup>
import {
  Cloud,
  House,
  Search,
  CloudSun,
  MapPin,
  Heart,
  X
} from 'lucide-vue-next';

// Recibe la sección activa y el estado del buscador desde App.vue
defineProps({
  seccionActiva: {
    type: String,
    default: 'Inicio'
  },
  busquedaActiva: {
    type: Boolean,
    default: false
  }
});

// Eventos que comunica la barra lateral al componente principal
const emitir = defineEmits([
  'cambiar-seccion',
  'activar-busqueda'
]);

// Opciones de navegación
const opciones = [
  { nombre: 'Inicio', icono: House },
  { nombre: 'Pronóstico', icono: CloudSun },
  { nombre: 'Mis ciudades', icono: MapPin },
  { nombre: 'Favoritos', icono: Heart }
];

// Envía la sección seleccionada a App.vue
function seleccionarSeccion(nombre) {
  emitir('cambiar-seccion', nombre);
}
</script>

<template>
  <aside class="barra-lateral">
    <div class="marca">
      <div class="icono-marca">
        <Cloud :size="27" />
      </div>

      <div>
        <h2>STORMIX</h2>
        <span>WEATHER EXPERIENCE</span>
      </div>
    </div>

    <div class="separador"></div>

    <p class="titulo-menu">MENÚ PRINCIPAL</p>

    <nav class="navegacion">
      <button
        v-for="opcion in opciones"
        :key="opcion.nombre"
        class="opcion-menu"
        :class="{ activa: seccionActiva === opcion.nombre }"
        @click="seleccionarSeccion(opcion.nombre)"
      >
        <component :is="opcion.icono" :size="19" />
        <span>{{ opcion.nombre }}</span>
      </button>
    </nav>

    <div class="separador separador-busqueda"></div>

    <p class="titulo-menu">EXPLORAR</p>

    <button
      class="opcion-menu opcion-busqueda"
      :class="{ activa: busquedaActiva }"
      @click="emitir('activar-busqueda')"
    >
      <Search v-if="!busquedaActiva" :size="19" />
      <X v-else :size="19" />

      <span>
        {{ busquedaActiva ? 'Cerrar búsqueda' : 'Buscar ciudad' }}
      </span>
    </button>


    <div class="espacio"></div>

    <div class="version">
      <span class="punto-conexion"></span>
      <span>STORMIX v1.0</span>
    </div>
  </aside>
</template>

<style scoped>
.barra-lateral {
  width: 255px;
  min-width: 255px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  padding: 27px 18px 20px;
  overflow-y: auto;
  background: #101b31;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.marca {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px;
}

.icono-marca {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  color: #27c9df;
  background: rgba(39, 201, 223, 0.12);
  border-radius: 12px;
}

.marca h2 {
  color: #f1f8ff;
  font-size: 19px;
  letter-spacing: 2px;
}

.marca span {
  display: block;
  margin-top: 4px;
  color: #7f95b0;
  font-size: 8px;
  letter-spacing: 1.3px;
}

.separador {
  height: 1px;
  margin: 27px 0 24px;
  background: rgba(255, 255, 255, 0.08);
}

.titulo-menu {
  padding: 0 10px;
  margin-bottom: 12px;
  color: #7186a2;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1.5px;
}

.navegacion {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.opcion-menu {
  width: 100%;
  min-height: 45px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 13px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: #9aacc3;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;
}

.opcion-menu:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.05);
}

.opcion-menu.activa {
  color: #35d2e4;
  background: rgba(39, 201, 223, 0.12);
}

.separador-busqueda {
  margin-top: 25px;
  margin-bottom: 23px;
}

.opcion-busqueda {
  color: #35d2e4;
}


.espacio {
  flex: 1;
  min-height: 25px;
}

.version {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 14px 10px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  color: #7186a2;
  font-size: 10px;
  letter-spacing: 1px;
}

.punto-conexion {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #35d2a0;
  box-shadow: 0 0 9px rgba(53, 210, 160, 0.5);
}

@media (max-width: 768px) {
  .barra-lateral {
    width: 100%;
    min-width: 0;
    height: auto;
    min-height: auto;
    position: relative;
    padding: 15px;
  }

  .separador,
  .titulo-menu,
  .espacio,
  .version {
    display: none;
  }

  .navegacion {
    flex-direction: row;
    flex-wrap: wrap;
    margin-top: 15px;
  }

  .opcion-menu {
    width: auto;
    flex: 1;
    justify-content: center;
    padding: 0 9px;
  }

  .panel-busqueda {
    margin-top: 10px;
  }
}
</style>