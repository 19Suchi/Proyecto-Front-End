<!--
  Proyecto: STORMIX
  Responsable: Luis Carlos Perez Gomez
  Pronóstico por horas del día actual (00:00 a 23:00, hora local de la ciudad).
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

const horasVisibles = computed(() =>
  props.horas.map((hora) => ({
    ...hora,
    horaTexto: hora.esActual ? 'Ahora' : hora.hora.substring(11, 16),
    temperaturaTexto: almacenConfig.mostrarTemperatura(hora.temperatura),
    icono: obtenerInfoClima(hora.codigoClima, hora.esNoche).icono,
  }))
);

// Desplaza la lista para que la hora actual quede a la vista.
watch(
  () => props.horas,
  async () => {
    await nextTick();
    const actual = lista.value?.querySelector('.actual');
    if (actual && lista.value) {
      const desplazamiento =
        actual.getBoundingClientRect().left - lista.value.getBoundingClientRect().left;
      lista.value.scrollLeft += desplazamiento - 12;
    }
  },
  { immediate: true }
);
</script>

<template>
  <div v-if="horasVisibles.length" ref="lista" class="lista-horas">
    <article
      v-for="hora in horasVisibles"
      :key="hora.hora"
      class="tarjeta-hora"
      :class="{ actual: hora.esActual }"
    >
      <span>{{ hora.horaTexto }}</span>
      <span class="icono-clima">{{ hora.icono }}</span>
      <strong>{{ hora.temperaturaTexto }}</strong>
      <small>💧 {{ hora.probabilidadLluvia }}%</small>
    </article>
  </div>

  <p v-else class="mensaje-vacio">No hay información del pronóstico por horas.</p>
</template>

<style scoped>
.lista-horas {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-behavior: smooth;
}

.tarjeta-hora {
  flex: 0 0 76px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 14px 6px;
  background: #152c43;
  border: 1px solid transparent;
  border-radius: 12px;
  color: #91a5bf;
  font-size: 12px;
}

.tarjeta-hora.actual {
  border-color: #27c9df;
  background: #183a52;
  color: #edf7ff;
}

.icono-clima {
  font-size: 24px;
}

.tarjeta-hora strong {
  color: #edf7ff;
  font-size: 15px;
}

.tarjeta-hora small {
  font-size: 11px;
}

.mensaje-vacio {
  color: #91a5bf;
  text-align: center;
  font-size: 13px;
  padding: 25px 10px;
}
</style>
