
<!--
  Proyecto: STORMIX
  Responsable: Luis Carlos Perez Gomez
  Pronóstico de cinco días.
-->
<script setup>
import { computed } from 'vue';
import { useAlmacenConfiguracion } from '../../almacenes/almacenConfiguracion';
import { obtenerInfoClima } from '../../utilidades/iconosClima';

// Recibo los datos del pronóstico.
const props = defineProps({
  dias: { type: Array, default: () => [] },
});

const almacenConfig = useAlmacenConfiguracion();

// Obtengo las temperaturas de los cinco días.
const temperaturas = computed(() =>
  props.dias.slice(0, 5).flatMap((dia) => [
    dia.temperaturaMinima,
    dia.temperaturaMaxima,
  ]).filter(Number.isFinite)
);

// Busco la temperatura más baja.
const minimaGeneral = computed(() =>
  temperaturas.value.length
    ? Math.min(...temperaturas.value)
    : 0
);

// Busco la temperatura más alta.
const maximaGeneral = computed(() =>
  temperaturas.value.length
    ? Math.max(...temperaturas.value)
    : 0
);

// Calculo el tamaño y la posición de cada barra.
function calcularBarra(minima, maxima) {
  if (!Number.isFinite(minima) || !Number.isFinite(maxima)) {
    return { display: 'none' };
  }

  const rango = maximaGeneral.value - minimaGeneral.value;

  // Evito dividir entre cero si las temperaturas son iguales.
  if (rango === 0) {
    return { left: '0%', width: '100%' };
  }

  const inicio = ((minima - minimaGeneral.value) / rango) * 100;
  const ancho = ((maxima - minima) / rango) * 100;

  return {
    left: `${inicio}%`,
    width: `${ancho}%`,
  };
}

// Organizo la información que se mostrará en las tarjetas.
const diasVisibles = computed(() =>
  props.dias.slice(0, 5).map((dia, indice) => {
    const info = obtenerInfoClima(dia.codigoClima);
    const fecha = new Date(`${dia.fecha}T12:00:00`);

    return {
      ...dia,

      // El primer día se muestra como Hoy.
      nombreDia:
        indice === 0
          ? 'Hoy'
          : fecha.toLocaleDateString('es-MX', {
              weekday: 'long',
            }),

      // Agrego la fecha debajo del nombre del día.
      fechaTexto: fecha.toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'short',
      }),

      esHoy: indice === 0,
      icono: info.icono,
      descripcion: info.descripcion,

      // Mantengo el cambio entre Celsius y Fahrenheit.
      maximaTexto: almacenConfig.mostrarTemperatura(
        dia.temperaturaMaxima
      ),

      minimaTexto: almacenConfig.mostrarTemperatura(
        dia.temperaturaMinima
      ),

      barra: calcularBarra(
        dia.temperaturaMinima,
        dia.temperaturaMaxima
      ),
    };
  })
);
</script>

<template>
  <div v-if="diasVisibles.length" class="contenedor-dias">

    <p class="descripcion-pronostico">
      Temperaturas mínimas y máximas de los próximos días
    </p>

    <!-- Creo una tarjeta por cada día -->
    <div class="lista-dias">
      <article
        v-for="dia in diasVisibles"
        :key="dia.fecha"
        class="tarjeta-dia"
        :class="{ 'dia-actual': dia.esHoy }"
      >

        <!-- Nombre del día y su fecha -->
        <div class="informacion-dia">
          <span class="nombre-dia">
            {{ dia.nombreDia }}
          </span>

          <small class="fecha-dia">
            {{ dia.fechaTexto }}
          </small>
        </div>

        <!-- Muestro el icono y las condiciones del clima -->
        <div class="estado-clima">
          <span
            class="icono-clima"
            :title="dia.descripcion"
          >
            {{ dia.icono }}
          </span>

          <small class="descripcion-clima">
            {{ dia.descripcion }}
          </small>
        </div>

        <!-- Probabilidad de lluvia de cada día -->
        <span class="lluvia" title="Probabilidad de lluvia">
          💧 {{ dia.probabilidadLluvia == null
            ? '—'
            : dia.probabilidadLluvia + '%' }}
        </span>

        <!-- Temperaturas mínimas y máximas -->
        <div class="temperaturas-dia">

          <span class="temperatura-minima">
            {{ dia.minimaTexto }}
          </span>

          <!-- La barra cambia según las temperaturas -->
          <div class="barra-temperatura">
            <div
              class="rango-temperatura"
              :style="dia.barra"
            ></div>
          </div>

          <strong class="temperatura-maxima">
            {{ dia.maximaTexto }}
          </strong>

        </div>
      </article>
    </div>
  </div>

  <!-- Mensaje cuando no hay datos disponibles -->
  <p v-else class="mensaje-vacio">
    No hay información del pronóstico de cinco días.
  </p>
</template>

<style scoped>
.contenedor-dias {
  width: 100%;
  min-width: 0;
}

.descripcion-pronostico {
  color: #91a5bf;
  font-size: 13px;
  margin: 0 0 18px;
}

.lista-dias {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Distribuyo la información de cada tarjeta */
.tarjeta-dia {
  display: grid;
  grid-template-columns:
    minmax(85px, 1fr)
    minmax(95px, 1fr)
    70px
    minmax(150px, 2fr);
  align-items: center;
  gap: 20px;
  padding: 16px 20px;
  background: #152c43;
  border: 1px solid #203a50;
  border-radius: 14px;
  transition: background 0.2s, border-color 0.2s;
}

/* Efecto al pasar el cursor */
.tarjeta-dia:hover {
  background: #1b354d;
  border-color: #3c617c;
}

/* Resalto el día actual con un borde turquesa */
.tarjeta-dia.dia-actual {
  border-color: #27c9df;
  background: #183a52;
}

.informacion-dia {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.nombre-dia {
  color: #edf7ff;
  font-size: 15px;
  font-weight: 600;
  text-transform: capitalize;
}

.dia-actual .nombre-dia {
  color: #27c9df;
}

.fecha-dia {
  color: #91a5bf;
  font-size: 12px;
}

.estado-clima {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

/* Aumento el tamaño de los iconos */
.icono-clima {
  font-size: 32px;
}

.descripcion-clima {
  color: #91a5bf;
  font-size: 11px;
  text-align: center;
}

.lluvia {
  color: #27c9df;
  font-size: 13px;
  text-align: center;
  white-space: nowrap;
}

.temperaturas-dia {
  display: flex;
  align-items: center;
  gap: 14px;
}

.temperatura-minima {
  color: #91a5bf;
  font-size: 15px;
  min-width: 42px;
  text-align: right;
  white-space: nowrap;
}

.temperatura-maxima {
  color: #edf7ff;
  font-size: 16px;
  min-width: 42px;
  white-space: nowrap;
}

/* Fondo de la barra de temperatura */
.barra-temperatura {
  position: relative;
  flex: 1;
  height: 8px;
  background: #294158;
  border-radius: 10px;
  overflow: hidden;
}

/* Uso un degradado para representar el rango de temperatura */
.rango-temperatura {
  position: absolute;
  height: 100%;
  border-radius: 10px;
  background: linear-gradient(
    90deg,
    #27c9df,
    #f6c453
  );
}

.mensaje-vacio {
  color: #91a5bf;
  text-align: center;
  font-size: 13px;
  padding: 25px 10px;
}

/* Ajusto las tarjetas para pantallas pequeñas */
@media (max-width: 700px) {
  .tarjeta-dia {
    grid-template-columns: 1fr 1fr 60px;
    gap: 12px;
    padding: 14px;
  }

  .temperaturas-dia {
    grid-column: 1 / -1;
  }

  .nombre-dia {
    font-size: 13px;
  }

  .icono-clima {
    font-size: 28px;
  }

  .descripcion-clima {
    font-size: 10px;
  }
}
</style>
