<script setup>
import { Search, Filter, RotateCcw } from 'lucide-vue-next'

defineProps({
  busqueda: String,
  paisSeleccionado: String,
  orden: String,
  paises: Array,
  total: Number,
  visibles: Number
})

const emitir = defineEmits([
  'update:busqueda',
  'update:paisSeleccionado',
  'update:orden',
  'limpiar'
])
</script>

<template>
  <div class="panel-filtros">

    <div class="titulo-filtros">
      <Filter :size="18" />
      <h3>Administrar favoritos</h3>
    </div>

    <div class="controles">

      <div class="campo">
        <label for="buscar-favorita">Buscar favorita</label>

        <div class="buscador">
          <Search :size="18" />

          <input
            id="buscar-favorita"
            type="text"
            placeholder="Nombre de la ciudad..."
            :value="busqueda"
            @input="emitir('update:busqueda', $event.target.value)"
          />
        </div>
      </div>

      <div class="campo">
        <label for="filtro-pais">País</label>

        <select
          id="filtro-pais"
          :value="paisSeleccionado"
          @change="emitir('update:paisSeleccionado', $event.target.value)"
        >
          <option value="">Todos los países</option>

          <option
            v-for="pais in paises"
            :key="pais"
            :value="pais"
          >
            {{ pais }}
          </option>
        </select>
      </div>

      <div class="campo">
        <label for="orden-favoritas">Ordenar por</label>

        <select
          id="orden-favoritas"
          :value="orden"
          @change="emitir('update:orden', $event.target.value)"
        >
          <option value="original">Orden original</option>
          <option value="nombre">Nombre (A-Z)</option>
          <option value="temperatura">Mayor temperatura</option>
        </select>
      </div>

      <button
        type="button"
        class="boton-limpiar"
        @click="emitir('limpiar')"
      >
        <RotateCcw :size="16" />
        Limpiar
      </button>

    </div>

    <p class="contador">
      Mostrando {{ visibles }} de {{ total }} ciudades favoritas
    </p>

  </div>
</template>

<style scoped>
.panel-filtros {
  background: #14243a;
  border: 1px solid #263b55;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 24px;
}

.titulo-filtros {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #35d5d0;
  margin-bottom: 18px;
}

.titulo-filtros h3 {
  margin: 0;
  font-size: 16px;
}

.controles {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  align-items: end;
  gap: 15px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.campo label {
  color: #91a6bd;
  font-size: 13px;
}

.buscador {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #35d5d0;
  background: #192f47;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #35516b;
}

input {
  width: 100%;
  min-width: 0;
  padding: 12px 0;
  background: transparent;
  border: none;
  outline: none;
  color: #f1f6fc;
}

select {
  width: 100%;
  padding: 12px;
  background: #192f47;
  color: #f1f6fc;
  border: 1px solid #35516b;
  border-radius: 8px;
}

.boton-limpiar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: transparent;
  color: #35d5d0;
  border: 1px solid #35516b;
  border-radius: 8px;
  cursor: pointer;
}

.boton-limpiar:hover {
  background: #193b4b;
}

.contador {
  margin: 18px 0 0;
  color: #91a6bd;
  font-size: 13px;
}

/* Pantalla mediana */
@media (max-width: 1024px) {
  .controles {
    grid-template-columns: 1fr 1fr;
  }
}

/* Pantalla pequeña */
@media (max-width: 640px) {
  .controles {
    grid-template-columns: 1fr;
  }
}
</style>
