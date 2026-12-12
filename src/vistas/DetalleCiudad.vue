<script setup>
// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Vista: detalle meteorológico de una ciudad mediante su ruta dinámica /city/:id.

import { ref, computed, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { Star, Share2, Check } from 'lucide-vue-next';

import PanelClima from '../componentes/clima/PanelClima.vue';
import { usarClima } from '../composables/usarClima';
import { useAlmacenClima } from '../almacenes/almacenClima';
import { useAlmacenFavoritos } from '../almacenes/almacenFavoritos';
import { coordenadasDesdeId } from '../utilidades/idCiudad';

const props = defineProps({
  id: { type: String, required: true },
  nombre: { type: String, default: '' },
  pais: { type: String, default: '' },
});

const almacenClima = useAlmacenClima();
const almacenFavoritos = useAlmacenFavoritos();
const { ciudadActiva } = storeToRefs(almacenClima);
const { cargarClimaCiudad } = usarClima();

const nombreCiudad = computed(() =>
  props.nombre || ciudadActiva.value?.nombre || 'Ciudad seleccionada'
);

const paisCiudad = computed(() =>
  props.pais || ciudadActiva.value?.pais || ''
);

const esFavorita = computed(() => almacenFavoritos.esFavorita(ciudadActiva.value));

function alternarFavorito() {
  almacenFavoritos.alternarFavorito(ciudadActiva.value);
}

const enlaceCopiado = ref(false);
const errorCompartir = ref('');

// Copiar el enlace de la ciudad actual.
async function compartirCiudad() {
  errorCompartir.value = '';

  const enlace = new URL(window.location.href);

  enlace.searchParams.set('nombre', nombreCiudad.value);
  enlace.searchParams.set('pais', paisCiudad.value);

  try {
    await navigator.clipboard.writeText(enlace.toString());

    enlaceCopiado.value = true;

    setTimeout(() => {
      enlaceCopiado.value = false;
    }, 2000);

  } catch {
    errorCompartir.value = 'No se pudo copiar el enlace.';
  }
}

// Consulta el clima de la ciudad indicada en la dirección.
function cargarDetalle(id) {
  // Si la ciudad ya está guardada, se usan sus datos completos (región, país...).
  const ciudadGuardada = almacenFavoritos.buscarCiudadPorId(id);
 if (ciudadGuardada) {
  cargarClimaCiudad({
    ...ciudadGuardada,
    nombre: props.nombre || ciudadGuardada.nombre,
    pais: props.pais || ciudadGuardada.pais,
  });
  return;
  }

  // Si no, se recuperan las coordenadas desde el id.
  const coordenadas = coordenadasDesdeId(id);
  if (!coordenadas) {
    almacenClima.iniciarCarga(null);
    almacenClima.guardarError('La dirección no corresponde a una ciudad válida.');
    return;
  }

  cargarClimaCiudad({
    nombre: props.nombre || 'Ciudad seleccionada',
    pais: props.pais,
    ...coordenadas,
  });
}

// Solo se vuelve a consultar cuando cambia el id de la ruta.
watch(
  () => [props.id, props.nombre, props.pais],
  () => cargarDetalle(props.id),
  { immediate: true }
);
</script>

<template>
  <section class="detalle-ciudad">
    <header class="encabezado-detalle">
      <div>
        <h2>{{ nombreCiudad }}</h2>
        <p>{{ paisCiudad || 'Consulta meteorológica por coordenadas' }}</p>
      </div>

      <button
        v-if="ciudadActiva"
        type="button"
        class="boton-favorito"
        :class="{ activa: esFavorita }"
        :aria-pressed="esFavorita"
        @click="alternarFavorito"
      >
        <Star :size="18" :fill="esFavorita ? 'currentColor' : 'none'" />
        {{ esFavorita ? 'En favoritos' : 'Agregar a favoritos' }}
      </button>
    </header>

    <button
  v-if="ciudadActiva"
  type="button"
  class="boton-compartir"
  @click="compartirCiudad"
>
  <Check v-if="enlaceCopiado" :size="18" />
  <Share2 v-else :size="18" />

  {{ enlaceCopiado ? 'Enlace copiado' : 'Compartir ciudad' }}
</button>

<p v-if="errorCompartir" role="alert">
  {{ errorCompartir }}
</p>

    <PanelClima />
  </section>
</template>

<style scoped>
.detalle-ciudad {
  width: 100%;
  color: #edf7ff;
}

.encabezado-detalle {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 25px;
}

.encabezado-detalle h2 {
  font-size: 28px;
}

.encabezado-detalle p {
  margin-top: 7px;
  color: #91a5bf;
  font-size: 14px;
}

.boton-favorito {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  border-radius: 9px;
  background: transparent;
  color: #fbbf24;
  font-weight: 600;
  cursor: pointer;
}

.boton-favorito:hover,
.boton-favorito.activa {
  background: rgba(251, 191, 36, 0.12);
}

.boton-compartir {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid #35d5d0;
  border-radius: 9px;
  background: transparent;
  color: #35d5d0;
  font-weight: 600;
  cursor: pointer;
}

.boton-compartir:hover {
  background: rgba(53, 213, 208, 0.12);
}

</style>
