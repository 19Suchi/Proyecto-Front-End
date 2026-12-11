<script setup>
// Proyecto: STORMIX
// Vista: pronóstico de la última ciudad consultada.

import { useRouter } from 'vue-router';
import { usarClima } from '../composables/usarClima';
import PanelClima from '../componentes/clima/PanelClima.vue';

const router = useRouter();
const { ciudadActiva } = usarClima();

function abrirBuscador() {
  router.push({ query: { buscar: '1' } });
}
</script>

<template>
  <PanelClima v-if="ciudadActiva" />

  <section v-else class="sin-ciudad">
    <span class="icono">🌤️</span>
    <h3>Elige una ciudad para ver su pronóstico</h3>
    <p>Busca una ciudad y aquí verás el clima actual, las horas de hoy y los próximos 5 días.</p>
    <button type="button" @click="abrirBuscador">Buscar una ciudad</button>
  </section>
</template>

<style scoped>
.sin-ciudad {
  padding: 45px 20px;
  text-align: center;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
  border-radius: 16px;
}

.icono {
  font-size: 40px;
}

.sin-ciudad h3 {
  margin-top: 14px;
  font-size: 18px;
}

.sin-ciudad p {
  max-width: 460px;
  margin: 10px auto 0;
  color: #91a5bf;
  line-height: 1.6;
  font-size: 13px;
}

.sin-ciudad button {
  margin-top: 22px;
  padding: 12px 20px;
  border: 0;
  border-radius: 9px;
  background: #27c9df;
  color: #071827;
  font-weight: bold;
  cursor: pointer;
}
</style>
