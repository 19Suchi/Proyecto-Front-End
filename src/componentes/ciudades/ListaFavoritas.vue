<script setup>
// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Componente: historial de ciudades y acceso a favoritos.

import { storeToRefs } from 'pinia';
import {
  MapPin,
  Clock3,
  Trash2,
  CloudSun,
  Star
} from 'lucide-vue-next';

import { useAlmacenFavoritos } from '../../almacenes/almacenFavoritos';

const almacen = useAlmacenFavoritos();
const { ciudadesConsultadas } = storeToRefs(almacen);

const emitir = defineEmits(['seleccionar-ciudad']);

// Consulta nuevamente una ciudad.
function consultarCiudad(ciudad) {
  emitir('seleccionar-ciudad', ciudad);
}

// Muestra la fecha de consulta.
function mostrarFecha(fecha) {
  if (!fecha) return 'Fecha no disponible';

  return new Date(fecha).toLocaleString('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

// Elimina una ciudad del historial.
function eliminarCiudad(id) {
  almacen.eliminarCiudadConsultada(id);
}

// Agrega o quita la ciudad de favoritos.
function alternarFavorito(ciudad) {
  almacen.alternarFavorito(ciudad);
}

// Comprueba si ya está guardada.
function esFavorita(ciudad) {
  return almacen.esFavorita(ciudad);
}
</script>

<template>
  <section class="contenedor-ciudades">

    <header class="encabezado-ciudades">
      <div>
        <span class="texto-superior">TU HISTORIAL</span>
        <p>Consulta nuevamente las ciudades que has explorado.</p>
      </div>

      <span class="contador">
        {{ ciudadesConsultadas.length }} ciudades
      </span>
    </header>

    <div v-if="ciudadesConsultadas.length === 0" class="estado-vacio">
      <MapPin :size="42" />
      <h3>Aún no tienes ciudades consultadas</h3>
      <p>
        Busca una ciudad desde el menú lateral y aparecerá aquí
        automáticamente.
      </p>
    </div>

    <div v-else class="lista-ciudades">

      <article
        v-for="ciudad in ciudadesConsultadas"
        :key="ciudad.id"
        class="tarjeta-ciudad"
      >
        <div class="icono-ciudad">
          <CloudSun :size="25" />
        </div>

        <div class="informacion-ciudad">
          <h3>{{ ciudad.nombre }}</h3>
          <p>{{ ciudad.pais || 'País no disponible' }}</p>

          <span class="fecha-consulta">
            <Clock3 :size="13" />
            {{ mostrarFecha(ciudad.fechaConsulta) }}
          </span>
        </div>

        <div class="acciones-ciudad">

          <button
            class="boton-consultar"
            @click="consultarCiudad(ciudad)"
          >
            Consultar
          </button>

          <button
            class="boton-favorito"
            :class="{ activa: esFavorita(ciudad) }"
            @click="alternarFavorito(ciudad)"
            :aria-pressed="esFavorita(ciudad)"
            :title="esFavorita(ciudad) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
          >
            <Star
              :size="19"
              :fill="esFavorita(ciudad) ? 'currentColor' : 'none'"
            />
            <span>
              {{ esFavorita(ciudad) ? 'Guardada' : 'Favorito' }}
            </span>
          </button>

          <button
            class="boton-eliminar"
            @click="eliminarCiudad(ciudad.id)"
            title="Eliminar del historial"
          >
            <Trash2 :size="17" />
          </button>

        </div>
      </article>

    </div>
  </section>
</template>

<style scoped>
/* Contenedor principal */
.contenedor-ciudades {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

/* Encabezado */
.encabezado-ciudades {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.texto-superior {
  color: #27c9df;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 2px;
}

.encabezado-ciudades h2 {
  margin-top: 8px;
  font-size: 25px;
}

.encabezado-ciudades p {
  margin-top: 7px;
  color: #91a5bf;
  font-size: 13px;
}

.contador {
  padding: 9px 13px;
  border-radius: 20px;
  background: rgba(39, 201, 223, 0.12);
  color: #35d2e4;
  font-size: 12px;
}

/* Estado vacío */
.estado-vacio {
  min-height: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  text-align: center;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
  border-radius: 16px;
  color: #35d2e4;
}

.estado-vacio h3 {
  margin-top: 18px;
  color: #edf7ff;
  font-size: 18px;
}

.estado-vacio p {
  max-width: 400px;
  margin-top: 10px;
  color: #91a5bf;
  font-size: 13px;
  line-height: 1.6;
}

/* Lista de ciudades */
.lista-ciudades {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.tarjeta-ciudad {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 19px;
  background: #102238;
  border: 1px solid rgba(120, 160, 190, 0.12);
  border-radius: 13px;
  transition: 0.2s;
}

.tarjeta-ciudad:hover {
  border-color: rgba(39, 201, 223, 0.4);
  transform: translateY(-2px);
}

.icono-ciudad {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: #35d2e4;
  background: rgba(39, 201, 223, 0.12);
  border-radius: 12px;
}

.informacion-ciudad {
  flex: 1;
  min-width: 0;
}

.informacion-ciudad h3 {
  font-size: 16px;
}

.informacion-ciudad p {
  margin-top: 4px;
  color: #91a5bf;
  font-size: 12px;
}

.fecha-consulta {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 9px;
  color: #7186a2;
  font-size: 11px;
}

/* Acciones */
.acciones-ciudad {
  display: flex;
  align-items: center;
  gap: 9px;
}

.boton-consultar,
.boton-eliminar,
.boton-favorito {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

.boton-consultar {
  padding: 10px 15px;
  background: #27c9df;
  color: #071827;
  font-size: 12px;
  font-weight: bold;
}

.boton-consultar:hover {
  background: #62e2ef;
}

/* Botón de favoritos */
.boton-favorito {
  min-width: 100px;
  height: 38px;
  padding: 0 10px;
  background: rgba(250, 204, 21, 0.12);
  border: 1px solid #facc15;
  color: #facc15;
  font-size: 12px;
  font-weight: bold;
}

.boton-favorito:hover {
  background: rgba(250, 204, 21, 0.25);
}

.boton-favorito.activa {
  background: rgba(250, 204, 21, 0.25);
  cursor: default;
}

/* Botón para eliminar */
.boton-eliminar {
  width: 38px;
  height: 38px;
  background: rgba(248, 113, 113, 0.1);
  color: #f87171;
}

.boton-eliminar:hover {
  background: rgba(248, 113, 113, 0.2);
}

/* Adaptación para celulares */
@media (max-width: 600px) {
  .encabezado-ciudades {
    align-items: flex-start;
    flex-direction: column;
  }

  .tarjeta-ciudad {
    flex-wrap: wrap;
  }

  .acciones-ciudad {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
