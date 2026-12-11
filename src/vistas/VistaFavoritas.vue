<script setup>
// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Vista: dashboard con el clima de todas las ciudades favoritas.

import { ref, computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { CloudSun, RefreshCw } from 'lucide-vue-next'

import { useAlmacenFavoritos } from '../almacenes/almacenFavoritos'
import { obtenerClimaPorCoordenadas } from '../servicios/servicioClima'
import { usarNavegacion } from '../composables/usarNavegacion'
import TarjetaCiudad from '../componentes/ciudades/TarjetaCiudad.vue'
import FiltrosFavoritas from '../componentes/ciudades/FiltrosFavoritas.vue'
import { usarFiltrosFavoritas } from '../composables/usarFiltrosFavoritas'

const almacen = useAlmacenFavoritos()
const { favoritas } = storeToRefs(almacen)
const { abrirCiudad } = usarNavegacion()

// Clima de cada favorita: { [id]: { cargando, datos, error } }.
// Los datos se guardan en °C y km/h, así que cambiar de unidad NO
// vuelve a consultar la API: cada tarjeta convierte al mostrar.
const climas = ref({})
const {
  busqueda,
  paisSeleccionado,
  orden,
  paises,
  ciudadesFiltradas,
  totalVisibles,
  limpiarFiltros
} = usarFiltrosFavoritas(favoritas, climas)

const idsFavoritas = computed(() => favoritas.value.map(ciudad => ciudad.id))
const algunaCargando = computed(() =>
  Object.values(climas.value).some(clima => clima.cargando)
)

// Consulta el clima de una ciudad y guarda el resultado en su tarjeta.
async function cargarClima(ciudad) {
  climas.value[ciudad.id] = { cargando: true, datos: null, error: null }

  try {
    const datos = await obtenerClimaPorCoordenadas(ciudad.latitud, ciudad.longitud)
    if (!climas.value[ciudad.id]) return // se quitó mientras cargaba
    climas.value[ciudad.id] = { cargando: false, datos, error: null }
  } catch (error) {
    if (!climas.value[ciudad.id]) return
    climas.value[ciudad.id] = {
      cargando: false,
      datos: null,
      error: error?.message || 'No se pudo consultar el clima.'
    }
  }
}

// Al cambiar la lista: consulta solo las nuevas y olvida las que se quitaron.
watch(
  idsFavoritas,
  (ids) => {
    Object.keys(climas.value).forEach(id => {
      if (!ids.includes(id)) delete climas.value[id]
    })

    favoritas.value
      .filter(ciudad => !climas.value[ciudad.id])
      .forEach(cargarClima)
  },
  { immediate: true }
)

// Vuelve a consultar todas (botón "Actualizar").
function actualizarTodas() {
  favoritas.value.forEach(cargarClima)
}

// Solicitar confirmación antes de eliminar una ciudad.
function confirmarEliminacion(ciudad) {
  const confirmado = window.confirm(
    `¿Deseas eliminar ${ciudad.nombre} de tus favoritos?`
  )

  if (confirmado) {
    almacen.eliminarFavorito(ciudad.id)
  }
}
</script>

<template>
  <section class="vista-favoritas">

    <!-- Encabezado de favoritos. -->
    <header class="encabezado">
      <div>
        <h2>Mis ciudades favoritas</h2>
        <p>
          Consulta las condiciones meteorológicas de tus ciudades guardadas.
        </p>
      </div>

      <button
        v-if="favoritas.length"
        type="button"
        class="boton-actualizar"
        :disabled="algunaCargando"
        @click="actualizarTodas"
      >
        <RefreshCw :size="16" :class="{ girando: algunaCargando }" />
        Actualizar
      </button>
    </header>
    <FiltrosFavoritas
  v-if="favoritas.length > 0"
  v-model:busqueda="busqueda"
  v-model:paisSeleccionado="paisSeleccionado"
  v-model:orden="orden"
  :paises="paises"
  :total="favoritas.length"
  :visibles="totalVisibles"
  @limpiar="limpiarFiltros"
/>

    <!-- Estado cuando no hay ciudades guardadas. -->
    <div v-if="favoritas.length === 0" class="estado-vacio">
      <CloudSun :size="45" />

      <h3>Aún no tienes ciudades favoritas</h3>

      <p>
        Busca una ciudad y toca «Agregar a favoritos» para tenerla siempre a la mano.
      </p>
    </div>

    <!-- Estado cuando los filtros no encuentran coincidencias. -->
    <div v-else-if="ciudadesFiltradas.length === 0" class="estado-vacio">
    <h3>No se encontraron ciudades</h3>
    <p>Intenta cambiar los filtros de búsqueda.</p>
    </div>

    <!-- Lista de ciudades favoritas con su clima. -->
    <div v-else class="lista-favoritas">

      <TarjetaCiudad
        v-for="ciudad in ciudadesFiltradas"
        :key="ciudad.id"
        :ciudad="ciudad"
        :clima="climas[ciudad.id]"
        @consultar="abrirCiudad"
        @eliminar="confirmarEliminacion(ciudad)"
        @reintentar="cargarClima(ciudad)"
      />

    </div>
  </section>
</template>

<style scoped>
.vista-favoritas {
  width: 100%;
  color: #f1f6fc;
}

.encabezado {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
}

.boton-actualizar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid rgba(39, 201, 223, 0.35);
  border-radius: 9px;
  background: transparent;
  color: #27c9df;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.boton-actualizar:disabled {
  opacity: 0.6;
  cursor: default;
}

.girando {
  animation: girar 1s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

.encabezado h2 {
  margin: 0 0 8px;
  font-size: 27px;
}

.encabezado p {
  margin: 0;
  color: #91a6bd;
  font-size: 14px;
  line-height: 1.6;
}

.lista-favoritas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 16px;
  width: 100%;
}

.estado-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 280px;
  padding: 30px;
  color: #35d5d0;
  text-align: center;
  background: #14243a;
  border: 1px dashed #35516b;
  border-radius: 17px;
}

.estado-vacio h3 {
  margin: 18px 0 8px;
  color: #f1f6fc;
}

.estado-vacio p {
  max-width: 380px;
  margin: 0;
  color: #91a6bd;
  line-height: 1.6;
}

@media (max-width: 600px) {
  .encabezado {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
