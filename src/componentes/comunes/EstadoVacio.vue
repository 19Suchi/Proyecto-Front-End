<!--
  Proyecto: STORMIX
  Responsable: Miguel Angel Cota Gonzalez
-->
<script setup>
// Se muestra cuando todavia no hay datos o no hubo resultados
defineProps({
  titulo: {
    type: String,
    default: 'Sin resultados para mostrar',
  },
  descripcion: {
    type: String,
    default: 'Busca o selecciona una ciudad para ver el pronostico.',
  },
});
</script>

<template>
  <div class="estado-vacio">
    <div class="icono-vacio-wrap" aria-hidden="true">
      <svg
        class="x-azul"
        viewBox="0 0 64 64"
        fill="none"
      >
        <line
          x1="16"
          y1="16"
          x2="48"
          y2="48"
          stroke="#2563eb"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <line
          x1="48"
          y1="16"
          x2="16"
          y2="48"
          stroke="#2563eb"
          stroke-width="3.2"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <p class="titulo-vacio">{{ titulo }}</p>
    <p class="descripcion-vacio">{{ descripcion }}</p>
  </div>
</template>

<style scoped>
.estado-vacio {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  container-type: inline-size;
  padding: clamp(0.95rem, 3.5cqi, 1.75rem) clamp(0.75rem, 3.5cqi, 1.5rem);
  border: 1px solid rgba(254, 202, 202, 0.55);
  background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 55%, #1e40af 100%);
  border-radius: 14px;
  text-align: center;
}

.icono-vacio-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  width: clamp(36px, 16cqi, 54px);
  aspect-ratio: 1 / 1;
  margin: 0 auto clamp(0.45rem, 2cqi, 0.65rem);
}

.x-azul {
  width: 100%;
  height: 100%;
  display: block;
}

.titulo-vacio {
  font-weight: 700;
  color: #ffe4e6;
  margin: 0 0 0.35rem;
  font-size: clamp(0.92rem, 3.2cqi, 1.08rem);
  overflow-wrap: anywhere;
}

.descripcion-vacio {
  margin: 0;
  color: #ede9fe;
  font-size: clamp(0.78rem, 2.6cqi, 0.92rem);
  overflow-wrap: anywhere;
}
</style>