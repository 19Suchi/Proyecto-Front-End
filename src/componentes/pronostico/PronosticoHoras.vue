
<!--
  Proyecto: STORMIX
  Responsable: Luis Carlos Perez Gomez
  Pronóstico por horas del día actual.
-->
<script setup>
import { computed, ref, watch, nextTick } from 'vue';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';
import { obtenerInfoClima } from '../../utilidades/iconosClima';

const props = defineProps({
  horas: { type: Array, default: () => [] },
});

const almacenConfig = useAlmacenConfiguracion();
const lista = ref(null);
function formatearHora(hora) {
  const [horas, minutos] = hora.substring(11, 16).split(':');
  const numeroHora = Number(horas);
  const periodo = numeroHora >= 12 ? 'PM' : 'AM';
  const hora12 = numeroHora % 12 || 12;

  return `${hora12}:${minutos} ${periodo}`;
}

const horasVisibles = computed(() =>
  props.horas.map((hora) => ({
    ...hora,
    horaTexto: hora.esActual ? 'Ahora' : formatearHora(hora.hora),
    temperaturaTexto: almacenConfig.mostrarTemperatura(hora.temperatura),
    icono: obtenerInfoClima(hora.codigoClima, hora.esNoche).icono,
  }))
);

// Permite desplazarse entre las horas.
function desplazar(direccion) {
  lista.value?.scrollBy({
    left: direccion * 350,
    behavior: 'smooth',
  });
}

// Muestra automáticamente la hora actual.
watch(
  () => props.horas,
  async () => {
    await nextTick();

    const actual = lista.value?.querySelector('.actual');

    if (actual && lista.value) {
      const desplazamiento =
        actual.getBoundingClientRect().left -
        lista.value.getBoundingClientRect().left;

      lista.value.scrollLeft += desplazamiento - 12;
    }
  },
  { immediate: true }
);
</script>

<template>
  <div v-if="horasVisibles.length" class="contenedor-horas">

    <div class="encabezado-horas">
      <p>Consulta el clima durante el día</p>

      <div class="controles">
        <button
          type="button"
          aria-label="Horas anteriores"
          @click="desplazar(-1)"
        >
          ‹
        </button>

        <button
          type="button"
          aria-label="Horas siguientes"
          @click="desplazar(1)"
        >
          ›
        </button>
      </div>
    </div>

    <div ref="lista" class="lista-horas">
      <article
        v-for="hora in horasVisibles"
        :key="hora.hora"
        class="tarjeta-hora"
        :class="{ actual: hora.esActual }"
      >
        <span class="hora-texto">
          {{ hora.horaTexto }}
        </span>

        <span class="icono-clima">
          {{ hora.icono }}
        </span>

        <strong>{{ hora.temperaturaTexto }}</strong>

        <small class="lluvia">
          💧 {{ hora.probabilidadLluvia ?? '—' }}{{ hora.probabilidadLluvia == null ? '' : '%' }}
        </small>

        <span
          v-if="hora.esActual"
          class="indicador-actual"
        ></span>
      </article>
    </div>
  </div>

  <p v-else class="mensaje-vacio">
    No hay información del pronóstico por horas.
  </p>
</template>

<style scoped>
.contenedor-horas {
  width: 100%;
  min-width: 0;
}

.encabezado-horas {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.encabezado-horas p {
  color: #91a5bf;
  font-size: 13px;
  margin: 0;
}

.controles {
  display: flex;
  gap: 8px;
}

.controles button {
  width: 34px;
  height: 34px;
  border: 1px solid #29465e;
  border-radius: 8px;
  background: #152c43;
  color: #edf7ff;
  font-size: 24px;
  cursor: pointer;
  transition: 0.2s;
}

.controles button:hover {
  background: #183a52;
  border-color: #27c9df;
  color: #27c9df;
}

.controles button:focus-visible {
  outline: 2px solid #27c9df;
  outline-offset: 2px;
}

.lista-horas {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 5px 2px 14px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: #29465e transparent;
}

.tarjeta-hora {
  position: relative;
  flex: 0 0 105px;
  min-height: 160px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 18px 10px;
  background: #152c43;
  border: 1px solid #203a50;
  border-radius: 14px;
  color: #91a5bf;
  transition: background 0.2s, border-color 0.2s;
}

.tarjeta-hora:hover {
  background: #1b354d;
  border-color: #3c617c;
}

.tarjeta-hora.actual {
  border-color: #27c9df;
  background: #183a52;
  color: #edf7ff;
}

.hora-texto {
  font-size: 13px;
  font-weight: 500;
}

.actual .hora-texto {
  color: #27c9df;
  font-weight: 600;
}

.icono-clima {
  font-size: 34px;
}

.tarjeta-hora strong {
  color: #edf7ff;
  font-size: 22px;
}

.lluvia {
  color: #27c9df;
  font-size: 12px;
}

.indicador-actual {
  position: absolute;
  bottom: 7px;
  width: 24px;
  height: 3px;
  border-radius: 4px;
  background: #27c9df;
}

.mensaje-vacio {
  color: #91a5bf;
  text-align: center;
  font-size: 13px;
  padding: 25px 10px;
}

@media (max-width: 600px) {
  .tarjeta-hora {
    flex-basis: 88px;
    min-height: 145px;
  }

  .icono-clima {
    font-size: 28px;
  }

  .tarjeta-hora strong {
    font-size: 19px;
  }

  .encabezado-horas p {
    font-size: 11px;
  }
}
</style>
