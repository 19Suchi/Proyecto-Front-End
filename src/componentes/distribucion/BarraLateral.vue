
<script setup>
import {
  CloudLightning,
  LayoutDashboard,
  CloudSun,
  MapPin,
  Heart,
  Settings,
  Search,
  ChevronLeft
} from 'lucide-vue-next'

defineProps({
  seccionActiva: {
    type: String,
    default: 'Inicio'
  }
})

const emitir = defineEmits([
  'cambiar-seccion',
  'activar-busqueda'
])

const opciones = [
  { nombre: 'Inicio', icono: LayoutDashboard },
  { nombre: 'Pronóstico', icono: CloudSun },
  { nombre: 'Mis ciudades', icono: MapPin },
  { nombre: 'Favoritos', icono: Heart }
]
</script>

<template>
  <aside class="barra-lateral">

    <!-- LOGOTIPO -->
    <div class="marca">
      <div class="marca-icono">
        <CloudLightning :size="29" />
      </div>

      <div class="marca-texto">
        <h1>STORMIX</h1>
        <span>WEATHER EXPERIENCE</span>
      </div>
    </div>

    <!-- BUSCADOR -->
    <div class="zona-busqueda">
      <button
        class="boton-busqueda"
        @click="emitir('activar-busqueda')"
        title="Buscar ciudad"
      >
        <Search :size="21" />
        <span>Buscar ciudad</span>
      </button>
    </div>

    <!-- NAVEGACIÓN -->
    <div class="navegacion">
      <span class="titulo-menu">MENÚ PRINCIPAL</span>

      <button
        v-for="opcion in opciones"
        :key="opcion.nombre"
        class="opcion-menu"
        :class="{ activa: seccionActiva === opcion.nombre }"
        @click="emitir('cambiar-seccion', opcion.nombre)"
      >
        <component :is="opcion.icono" :size="20" />
        <span>{{ opcion.nombre }}</span>

        <div
          v-if="seccionActiva === opcion.nombre"
          class="indicador-activo"
        ></div>
      </button>
    </div>

    <!-- CONFIGURACIÓN -->
    <div class="zona-inferior">
      <button
        class="opcion-menu"
        :class="{ activa: seccionActiva === 'Configuración' }"
        @click="emitir('cambiar-seccion', 'Configuración')"
      >
        <Settings :size="20" />
        <span>Configuración</span>
      </button>

      <div class="separador"></div>

      <div class="version">
        <span class="punto-conexion"></span>
        <span>STORMIX v1.0</span>
      </div>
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
  z-index: 20;

  display: flex;
  flex-direction: column;

  padding: 30px 19px;
  background: #101b31;
  border-right: 1px solid rgba(130, 170, 210, 0.12);
  color: #eaf4ff;
}

.marca {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 48px;
}

.marca-icono {
  width: 46px;
  height: 46px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #65d9f0;
  background: rgba(25, 198, 219, 0.12);
  border: 1px solid rgba(25, 198, 219, 0.25);
  border-radius: 13px;
}

.marca-texto h1 {
  font-size: 20px;
  letter-spacing: 2px;
  font-weight: 800;
}

.marca-texto span {
  font-size: 9px;
  letter-spacing: 1.3px;
  color: #7890ad;
}

.zona-busqueda {
  margin-bottom: 38px;
}

.boton-busqueda,
.opcion-menu {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 14px;
  border: none;
  border-radius: 11px;
  background: transparent;
  color: #a9bad0;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: all 0.25s ease;
}

.boton-busqueda {
  background: rgba(25, 198, 219, 0.09);
  border: 1px solid rgba(25, 198, 219, 0.2);
  color: #65d9f0;
}

.boton-busqueda:hover {
  background: rgba(25, 198, 219, 0.18);
}

.titulo-menu {
  display: block;
  margin: 0 0 15px 13px;
  font-size: 10px;
  letter-spacing: 1.5px;
  color: #617894;
  font-weight: 700;
}

.navegacion {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.opcion-menu:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
}

.opcion-menu.activa {
  background: rgba(25, 198, 219, 0.12);
  color: #65d9f0;
}

.indicador-activo {
  width: 5px;
  height: 22px;
  margin-left: auto;
  border-radius: 5px;
  background: #19c6db;
  box-shadow: 0 0 12px rgba(25, 198, 219, 0.6);
}

.zona-inferior {
  margin-top: auto;
}

.separador {
  height: 1px;
  background: rgba(130, 170, 210, 0.12);
  margin: 20px 0;
}

.version {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-left: 12px;
  color: #7188a4;
  font-size: 11px;
}

.punto-conexion {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #36d6a0;
  box-shadow: 0 0 8px #36d6a0;
}
</style>
