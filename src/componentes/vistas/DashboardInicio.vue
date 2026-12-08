
<script setup>
import { ref } from 'vue'

const pronosticoHoras = ref([
  { hora: 'Ahora', icono: '🌤️', temperatura: 24 },
  { hora: '14:00', icono: '☀️', temperatura: 26 },
  { hora: '15:00', icono: '☀️', temperatura: 27 },
  { hora: '16:00', icono: '🌤️', temperatura: 25 },
  { hora: '17:00', icono: '⛅', temperatura: 23 },
  { hora: '18:00', icono: '🌙', temperatura: 21 }
])

const pronosticoDias = ref([
  { dia: 'Martes', icono: '☀️', condicion: 'Despejado', max: 27, min: 17 },
  { dia: 'Miércoles', icono: '🌤️', condicion: 'Parcialmente nublado', max: 25, min: 16 },
  { dia: 'Jueves', icono: '🌧️', condicion: 'Lluvia ligera', max: 22, min: 15 },
  { dia: 'Viernes', icono: '⛅', condicion: 'Nublado', max: 23, min: 16 },
  { dia: 'Sábado', icono: '☀️', condicion: 'Despejado', max: 28, min: 18 }
])
</script>

<template>
  <div class="dashboard">

    <div class="aviso-demo">
      <span>●</span>
      Datos de demostración
    </div>

    <!-- Clima actual -->
    <section class="clima-principal">
      <div class="informacion-clima">
        <span class="etiqueta">CLIMA ACTUAL</span>

        <h2>Tijuana, México</h2>
        <p class="fecha">Consulta meteorológica</p>

        <div class="temperatura">
          <span>24°</span>
          <span class="icono-clima">🌤️</span>
        </div>

        <p class="condicion">Parcialmente nublado</p>
        <p class="max-min">Máx. 27° <span>·</span> Mín. 17°</p>
      </div>

      <div class="resumen-clima">
        <div class="dato-clima">
          <span class="icono-dato">🌡️</span>
          <div>
            <span class="nombre-dato">Sensación térmica</span>
            <strong>26 °C</strong>
          </div>
        </div>

        <div class="dato-clima">
          <span class="icono-dato">💧</span>
          <div>
            <span class="nombre-dato">Humedad</span>
            <strong>65%</strong>
          </div>
        </div>

        <div class="dato-clima">
          <span class="icono-dato">💨</span>
          <div>
            <span class="nombre-dato">Viento</span>
            <strong>12 km/h</strong>
          </div>
        </div>

        <div class="dato-clima">
          <span class="icono-dato">🌧️</span>
          <div>
            <span class="nombre-dato">Prob. de lluvia</span>
            <strong>10%</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- Pronóstico por horas -->
    <section class="seccion-pronostico">
      <div class="titulo-seccion">
        <div>
          <span class="etiqueta">PRÓXIMAS HORAS</span>
          <h2>Pronóstico por horas</h2>
        </div>
      </div>

      <div class="tarjetas-horas">
        <article
          v-for="item in pronosticoHoras"
          :key="item.hora"
          class="tarjeta-hora"
        >
          <span class="hora">{{ item.hora }}</span>
          <span class="icono-hora">{{ item.icono }}</span>
          <strong>{{ item.temperatura }}°</strong>
        </article>
      </div>
    </section>

    <!-- Pronóstico semanal -->
    <section class="seccion-pronostico">
      <div class="titulo-seccion">
        <div>
          <span class="etiqueta">PRÓXIMOS DÍAS</span>
          <h2>Pronóstico semanal</h2>
        </div>
      </div>

      <div class="lista-dias">
        <article
          v-for="dia in pronosticoDias"
          :key="dia.dia"
          class="tarjeta-dia"
        >
          <strong class="nombre-dia">{{ dia.dia }}</strong>
          <span class="icono-dia">{{ dia.icono }}</span>
          <span class="condicion-dia">{{ dia.condicion }}</span>
          <div class="temperaturas-dia">
            <strong>{{ dia.max }}°</strong>
            <span>{{ dia.min }}°</span>
          </div>
        </article>
      </div>
    </section>

  </div>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.aviso-demo {
  align-self: flex-end;
  color: #91a5bf;
  font-size: 11px;
}

.aviso-demo span {
  color: #e6b85c;
  margin-right: 5px;
}

.clima-principal {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 30px;
  padding: 32px;
  border-radius: 18px;
  background: linear-gradient(125deg, #173b57, #12243a 65%, #102033);
  border: 1px solid rgba(39, 201, 223, 0.15);
}

.etiqueta {
  display: block;
  color: #27c9df;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.informacion-clima h2 {
  font-size: 23px;
  color: #fff;
}

.fecha,
.max-min {
  color: #91a5bf;
  font-size: 12px;
  margin-top: 8px;
}

.temperatura {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 15px;
}

.temperatura > span:first-child {
  color: #fff;
  font-size: 76px;
  font-weight: 600;
  line-height: 1;
}

.icono-clima {
  font-size: 48px;
}

.condicion {
  color: #d8e8f5;
  font-size: 15px;
  margin-top: 12px;
}

.max-min span {
  color: #27c9df;
  padding: 0 5px;
}

.resumen-clima {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  align-content: center;
}

.dato-clima {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 17px 12px;
  background: rgba(5, 17, 32, 0.3);
  border: 1px solid rgba(255,255,255,.05);
  border-radius: 12px;
}

.icono-dato {
  font-size: 23px;
}

.nombre-dato {
  display: block;
  color: #91a5bf;
  font-size: 10px;
  margin-bottom: 6px;
}

.dato-clima strong {
  color: #fff;
  font-size: 14px;
}

.titulo-seccion h2 {
  color: #edf7ff;
  font-size: 19px;
}

.tarjetas-horas {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin-top: 17px;
}

.tarjeta-hora {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 19px 8px;
  background: #12243a;
  border: 1px solid rgba(255,255,255,.05);
  border-radius: 12px;
}

.hora {
  color: #91a5bf;
  font-size: 11px;
}

.icono-hora {
  font-size: 25px;
}

.tarjeta-hora strong {
  color: #fff;
  font-size: 18px;
}

.lista-dias {
  margin-top: 17px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tarjeta-dia {
  display: grid;
  grid-template-columns: 1fr 50px 1.5fr 100px;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: #12243a;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,.04);
}

.nombre-dia {
  color: #edf7ff;
  font-size: 13px;
}

.icono-dia {
  font-size: 22px;
}

.condicion-dia {
  color: #91a5bf;
  font-size: 12px;
}

.temperaturas-dia {
  display: flex;
  justify-content: flex-end;
  gap: 18px;
  font-size: 13px;
}

.temperaturas-dia strong {
  color: #fff;
}

.temperaturas-dia span {
  color: #91a5bf;
}

@media (max-width: 1000px) {
  .clima-principal {
    grid-template-columns: 1fr;
  }

  .tarjetas-horas {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 600px) {
  .clima-principal {
    padding: 22px;
  }

  .resumen-clima {
    grid-template-columns: 1fr 1fr;
  }

  .tarjetas-horas {
    grid-template-columns: repeat(2, 1fr);
  }

  .tarjeta-dia {
    grid-template-columns: 1fr 35px 80px;
  }

  .condicion-dia {
    display: none;
  }

  .temperaturas-dia {
    gap: 10px;
  }
}
</style>
