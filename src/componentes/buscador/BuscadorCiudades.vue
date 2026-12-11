<!--
  Proyecto: STORMIX
  Responsable: Itzayana Yaneth Guillen Suchiapa
  Buscador de ciudades con sugerencias (API de Geocoding de Open-Meteo).
-->

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { Search, MapPin, LoaderCircle, X } from 'lucide-vue-next';
import { buscarCiudadesPorNombre } from '../../servicios/servicioGeocodificacion';

const props = defineProps({
  // Pone el cursor en el campo al abrir el buscador.
  enfocar: { type: Boolean, default: false },
});

const emitir = defineEmits(['seleccionar-ciudad', 'cerrar']);

const contenedor = ref(null);
const campo = ref(null);
const busqueda = ref('');
const ciudades = ref([]);
const cargando = ref(false);
const error = ref('');
const buscado = ref(false); // ya terminó al menos una búsqueda con el texto actual
const indiceResaltado = ref(-1);
let temporizador = null;
let ultimaBusqueda = 0;

// Buscar ciudades mientras se escribe (espera 400 ms entre teclas).
watch(busqueda, (nuevoTexto) => {
  clearTimeout(temporizador);

  ciudades.value = [];
  error.value = '';
  buscado.value = false;
  indiceResaltado.value = -1;

  const texto = nuevoTexto.trim();

  if (texto.length < 2) {
    ultimaBusqueda++;
    cargando.value = false;
    return;
  }

  // Se marca como "cargando" desde ya para no mostrar "sin resultados" antes de buscar.
  cargando.value = true;

  temporizador = setTimeout(async () => {
    const identificador = ++ultimaBusqueda;

    try {
      const resultados = await buscarCiudadesPorNombre(texto);
      if (identificador !== ultimaBusqueda) return;
      ciudades.value = resultados;
    } catch (err) {
      if (identificador !== ultimaBusqueda) return;
      error.value = err?.message || 'No se pudieron buscar las ciudades.';
    } finally {
      if (identificador === ultimaBusqueda) {
        cargando.value = false;
        buscado.value = true;
      }
    }
  }, 400);
});

function seleccionarCiudad(ciudad) {
  emitir('seleccionar-ciudad', ciudad);
  limpiarBusqueda();
}

function limpiarBusqueda() {
  clearTimeout(temporizador);
  ultimaBusqueda++;
  busqueda.value = '';
  ciudades.value = [];
  error.value = '';
  cargando.value = false;
  buscado.value = false;
}

// Teclado: flechas para moverse, Enter para elegir, Escape para cerrar.
function alPresionarTecla(evento) {
  const total = ciudades.value.length;

  if (evento.key === 'ArrowDown' && total) {
    evento.preventDefault();
    indiceResaltado.value = (indiceResaltado.value + 1) % total;
  } else if (evento.key === 'ArrowUp' && total) {
    evento.preventDefault();
    indiceResaltado.value = (indiceResaltado.value - 1 + total) % total;
  } else if (evento.key === 'Enter' && total) {
    evento.preventDefault();
    seleccionarCiudad(ciudades.value[Math.max(indiceResaltado.value, 0)]);
  } else if (evento.key === 'Escape') {
    if (busqueda.value) limpiarBusqueda();
    else emitir('cerrar');
  }
}

// Cierra las sugerencias al hacer clic fuera del buscador.
function alHacerClicFuera(evento) {
  if (contenedor.value && !contenedor.value.contains(evento.target)) {
    ciudades.value = [];
    buscado.value = false;
  }
}

onMounted(() => {
  document.addEventListener('mousedown', alHacerClicFuera);
  if (props.enfocar) campo.value?.focus();
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', alHacerClicFuera);
  clearTimeout(temporizador);
});
</script>

<template>
  <div ref="contenedor" class="contenedor-buscador">
    <div class="campo-busqueda">
      <Search :size="21" class="icono-busqueda" />

      <input
        ref="campo"
        v-model="busqueda"
        type="text"
        placeholder="Buscar ciudad..."
        autocomplete="off"
        aria-label="Buscar ciudad"
        role="combobox"
        :aria-expanded="ciudades.length > 0"
        aria-controls="sugerencias-ciudades"
        @keydown="alPresionarTecla"
      />

      <LoaderCircle v-if="cargando" :size="19" class="icono-cargando" />

      <button
        v-else-if="busqueda"
        type="button"
        class="boton-limpiar"
        aria-label="Limpiar búsqueda"
        @click="limpiarBusqueda"
      >
        <X :size="18" />
      </button>
    </div>

    <div v-if="ciudades.length" id="sugerencias-ciudades" class="resultados" role="listbox">
      <button
        v-for="(ciudad, indice) in ciudades"
        :key="`${ciudad.idApi}-${indice}`"
        type="button"
        role="option"
        class="resultado-ciudad"
        :class="{ resaltada: indice === indiceResaltado }"
        :aria-selected="indice === indiceResaltado"
        @click="seleccionarCiudad(ciudad)"
        @mouseenter="indiceResaltado = indice"
      >
        <span class="icono-ubicacion">
          <MapPin :size="19" />
        </span>

        <span class="datos-ciudad">
          <strong>{{ ciudad.nombre }}</strong>
          <small>{{ [ciudad.region, ciudad.pais].filter(Boolean).join(', ') }}</small>
        </span>
      </button>
    </div>

    <div v-else-if="error" class="mensaje-buscador error" role="alert">
      {{ error }}
    </div>

    <div v-else-if="buscado && !cargando" class="mensaje-buscador">
      No se encontraron ciudades con «{{ busqueda.trim() }}». Revisa cómo está escrito.
    </div>
  </div>
</template>

<style scoped>
.contenedor-buscador {
  position: relative;
  width: 100%;
  max-width: 520px;
  z-index: 30;
}

.campo-busqueda {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 17px;
  height: 54px;
  background: #14233d;
  border: 1px solid rgba(101, 217, 240, 0.2);
  border-radius: 14px;
  transition: border-color 0.2s ease;
}

.campo-busqueda:focus-within {
  border-color: #19c6db;
  box-shadow: 0 0 18px rgba(25, 198, 219, 0.1);
}

.icono-busqueda {
  color: #65d9f0;
  flex-shrink: 0;
}

.campo-busqueda input {
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: #eaf4ff;
  font-size: 14px;
}

.campo-busqueda input::placeholder {
  color: #7890ad;
}

.icono-cargando {
  color: #65d9f0;
  animation: girar 1s linear infinite;
}

.boton-limpiar {
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #8da4bf;
  cursor: pointer;
}

.resultados {
  position: absolute;
  top: 62px;
  left: 0;
  width: 100%;
  padding: 7px;
  background: #14233d;
  border: 1px solid rgba(101, 217, 240, 0.2);
  border-radius: 14px;
  box-shadow: 0 14px 35px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.resultado-ciudad {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: #eaf4ff;
  text-align: left;
  cursor: pointer;
}

.resultado-ciudad:hover,
.resultado-ciudad.resaltada {
  background: rgba(25, 198, 219, 0.12);
}

.icono-ubicacion {
  color: #65d9f0;
}

.datos-ciudad {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.datos-ciudad strong {
  font-size: 14px;
}

.datos-ciudad small {
  color: #8da4bf;
  font-size: 11px;
}

.mensaje-buscador {
  position: absolute;
  top: 62px;
  width: 100%;
  padding: 16px;
  background: #14233d;
  border: 1px solid rgba(101, 217, 240, 0.2);
  border-radius: 12px;
  color: #a9bad0;
  font-size: 13px;
}

.mensaje-buscador.error {
  color: #ff9292;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}
</style>
