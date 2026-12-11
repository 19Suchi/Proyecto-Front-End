<!--
  Proyecto: STORMIX
  Responsable: Miguel Angel Cota Gonzalez
-->

<script setup>
import { useId } from 'vue';

defineProps({
  mensaje: {
    type: String,
    default: 'Cargando informacion del clima...',
  },
});

const uid = useId().replace(/:/g, '');
const gradId = `nubeBlancoAzul-${uid}`;
const clipId = `clipGlobo-${uid}`;
const maskId = `mascaraIzqDer-${uid}`;
</script>

<template>
  <div class="estado-carga" role="status" aria-live="polite">
    <div class="escena-tierra" aria-hidden="true">
      <svg
        class="planeta-tierra"
        viewBox="0 0 112 100"
        fill="none"
      >
        <defs>
          <linearGradient :id="gradId" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96" />
            <stop offset="65%" stop-color="#ffffff" stop-opacity="0.88" />
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0.95" />
          </linearGradient>

          <clipPath :id="clipId">
            <circle cx="56" cy="50" r="32" />
          </clipPath>

          <mask :id="maskId">
            <rect x="14" y="0" width="84" height="100" fill="#ffffff" />
          </mask>
        </defs>

        <g class="globo-completo">
          <circle
            cx="56"
            cy="50"
            r="32"
            stroke="#2563eb"
            stroke-width="2.5"
          />

          <g class="continentes">
            <polygon
              points="46,22 57,22 54,36 45,32"
              stroke="#2563eb"
              stroke-width="2.2"
              stroke-linejoin="round"
            />

            <polygon
              points="33,27 41,30 39,38 45,42 41,47 38,47 41,55 50,60 45,73 40,73 41,61 34,55 36,45 29,42"
              stroke="#2563eb"
              stroke-width="2.2"
              stroke-linejoin="round"
            />

            <polygon
              points="63,28 79,28 81,48 71,52 72,64 66,59 64,49 58,46 60,40 67,39 62,35"
              stroke="#2563eb"
              stroke-width="2.2"
              stroke-linejoin="round"
            />
          </g>

          <g :clip-path="`url(#${clipId})`">
            <path
              class="continente-gigante"
              d="M 16 49 L 21 36 L 31 27 L 45 23 L 60 25 L 74 29 L 88 34 L 96 42 L 92 50 L 96 58 L 85 66 L 71 70 L 58 67 L 45 71 L 30 66 L 19 58 Z"
              stroke="#2563eb"
              stroke-width="2.3"
              stroke-linejoin="round"
            />
          </g>

          <g class="lineas-continentes" :clip-path="`url(#${clipId})`">
            <line
              x1="29"
              y1="33"
              x2="46"
              y2="33"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <line
              x1="32"
              y1="44"
              x2="50"
              y2="44"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <line
              x1="35"
              y1="62"
              x2="49"
              y2="62"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <line
              x1="60"
              y1="31"
              x2="79"
              y2="31"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <line
              x1="58"
              y1="42"
              x2="78"
              y2="42"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <line
              x1="61"
              y1="55"
              x2="73"
              y2="55"
              stroke="#2563eb"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </g>
        </g>

        <g :mask="`url(#${maskId})`">
          <path
            class="nube-movimiento nube-alta"
            d="M 19 29 H 36 A 4.2 4.2 0 0 0 36 20.6 A 6.2 6.2 0 0 0 24.4 22.8 A 3.8 3.8 0 0 0 19 29 Z"
            :fill="`url(#${gradId})`"
          />
          <path
            class="nube-movimiento nube-media"
            d="M 16 54 H 37 A 4.8 4.8 0 0 0 37 44.4 A 7 7 0 0 0 23.6 46.8 A 4.2 4.2 0 0 0 16 54 Z"
            :fill="`url(#${gradId})`"
          />
          <path
            class="nube-movimiento nube-baja"
            d="M 20 77 H 35 A 3.8 3.8 0 0 0 35 69.4 A 5.6 5.6 0 0 0 24.8 71.4 A 3.5 3.5 0 0 0 20 77 Z"
            :fill="`url(#${gradId})`"
          />
        </g>
      </svg>
    </div>

    <p class="texto-carga">{{ mensaje }}</p>
  </div>
</template>

<style scoped>
/* Se encarga de la animacion del simbolo de carga de la tierra */
.estado-carga {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(0.5rem, 2cqi, 0.85rem);
  width: 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  container-type: inline-size;
  padding: clamp(0.85rem, 3.5cqi, 2rem) clamp(0.75rem, 3.5cqi, 1.5rem);
  border-radius: 14px;
  background: linear-gradient(135deg, #6d28d9 0%, #5b21b6 50%, #1d4ed8 100%);
  border: 1px solid rgba(196, 181, 253, 0.45);
}

.escena-tierra {
  display: flex;
  align-items: center;
  justify-content: center;
  width: clamp(56px, 28cqi, 112px);
  aspect-ratio: 112 / 100;
  flex-shrink: 0;
  background: transparent;
}

.planeta-tierra {
  width: 100%;
  height: 100%;
  display: block;
}

.globo-completo {
  transform-origin: 56px 50px;
  animation: animar-globo-completo 5.4s ease-in-out infinite;
}

.continentes {
  transform-origin: 56px 50px;
  animation: animar-continentes-normales 5.4s ease-in-out infinite;
}

.continente-gigante {
  opacity: 0;
  transform-origin: 56px 50px;
  animation: animar-continente-gigante 5.4s ease-in-out infinite;
}

.lineas-continentes {
  transform-origin: 56px 50px;
  animation: animar-lineas-continentes 5.4s ease-in-out infinite;
}

.nube-movimiento {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: mover-nube-a-derecha 5.4s linear infinite;
  animation-delay: 1.5s;
}

.nube-media {
  animation-delay: 1.28s;
}

.nube-baja {
  animation-delay: 1.06s;
}

.texto-carga {
  margin: 0;
  font-size: clamp(0.78rem, 2.8cqi, 0.95rem);
  color: #f5f3ff;
  font-weight: 500;
  text-align: center;
  max-width: 100%;
  overflow-wrap: anywhere;
}

@keyframes animar-globo-completo {
  0% {
    transform: translateX(0px) scaleX(0.98) scaleY(1);
  }
  20% {
    transform: translateX(0px) scaleX(1.02) scaleY(0.99);
  }
  35% {
    transform: translateX(0px) scaleX(1) scaleY(1);
  }
  50% {
    transform: translateX(0px) scaleX(1.1) scaleY(0.9);
  }
  65% {
    transform: translateX(0px) scaleX(1.12) scaleY(0.88);
  }
  80% {
    transform: translateX(0px) scaleX(1.05) scaleY(0.95);
  }
  100% {
    transform: translateX(0px) scaleX(0.98) scaleY(1);
  }
}

@keyframes animar-continentes-normales {
  0%,
  45.99% {
    opacity: 1;
  }
  46%,
  63% {
    opacity: 0;
  }
  63.01%,
  100% {
    opacity: 1;
  }
}

@keyframes animar-continente-gigante {
  0%,
  45.99% {
    opacity: 0;
    transform: translateX(0px) scaleX(0.96) scaleY(1);
  }
  46% {
    opacity: 1;
    transform: translateX(0px) scaleX(1.06) scaleY(1);
  }
  54% {
    opacity: 1;
    transform: translateX(0px) scaleX(1.1) scaleY(0.98);
  }
  63% {
    opacity: 1;
    transform: translateX(0px) scaleX(1.06) scaleY(1);
  }
  63.01%,
  100% {
    opacity: 0;
    transform: translateX(0px) scaleX(0.96) scaleY(1);
  }
}

@keyframes animar-lineas-continentes {
  0%,
  36% {
    opacity: 0;
    transform: translateX(0px);
  }
  48% {
    opacity: 0.95;
    transform: translateX(3px);
  }
  62% {
    opacity: 0.95;
    transform: translateX(-3px);
  }
  76% {
    opacity: 0.7;
    transform: translateX(2px);
  }
  88%,
  100% {
    opacity: 0;
    transform: translateX(0px);
  }
}

@keyframes mover-nube-a-derecha {
  0%,
  13.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  14% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  17% {
    opacity: 0.88;
    transform: translateX(0px) scaleX(1);
  }
  26% {
    opacity: 0.92;
    transform: translateX(44px) scaleX(0.96);
  }
  27% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
  27.01%,
  28.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  29% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  31% {
    opacity: 0.95;
    transform: translateX(0px) scaleX(1);
  }
  37% {
    opacity: 0.95;
    transform: translateX(44px) scaleX(0.96);
  }
  38% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
  38.01%,
  39.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  40% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  42% {
    opacity: 1;
    transform: translateX(0px) scaleX(1);
  }
  50% {
    opacity: 1;
    transform: translateX(44px) scaleX(0.96);
  }
  51% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
  51.01%,
  52.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  53% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  55% {
    opacity: 1;
    transform: translateX(0px) scaleX(1);
  }
  63% {
    opacity: 1;
    transform: translateX(44px) scaleX(0.96);
  }
  64% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
  64.01%,
  65.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  66% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  68% {
    opacity: 1;
    transform: translateX(0px) scaleX(1);
  }
  76% {
    opacity: 1;
    transform: translateX(44px) scaleX(0.96);
  }
  77% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
  77.01%,
  78.99% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }

  79% {
    opacity: 0;
    transform: translateX(-6px) scaleX(0.88);
  }
  81% {
    opacity: 0.92;
    transform: translateX(0px) scaleX(0.96);
  }
  87% {
    opacity: 0.88;
    transform: translateX(44px) scaleX(0.92);
  }
  88%,
  100% {
    opacity: 0;
    transform: translateX(48px) scaleX(0.8);
  }
}
</style>