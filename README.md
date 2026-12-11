# STORMIX

Dashboard del clima hecho con Vue 3, Pinia y Vue Router. Usa la API gratuita de
[Open-Meteo](https://open-meteo.com/) (pronóstico y geocoding, no requiere clave).

## Cómo correrlo

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # compila a /dist
```

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Inicio con el resumen de la última ciudad |
| `/pronostico` | Pronóstico de la última ciudad consultada |
| `/ciudades` | Historial de ciudades consultadas |
| `/favoritos` | Dashboard con el clima de todas las favoritas |
| `/city/:id` | Detalle de una ciudad. El id son sus coordenadas: `/city/32.5027_-117.0037` |

Al publicar en un hosting estático (Netlify, Vercel, GitHub Pages) hay que redirigir
todas las rutas a `index.html`, o `/city/...` dará 404 al recargar.

## Reglas para el equipo

**Unidades.** La API siempre se consulta en °C y km/h. Nunca escriban °C, °F,
km/h o mph a mano; muestren los valores con el almacén de configuración:

```js
const almacenConfig = useAlmacenConfiguracion();
almacenConfig.mostrarTemperatura(dato.temperatura); // "20°C" o "68°F"
almacenConfig.mostrarViento(dato.velocidadViento);  // "10 km/h" o "6 mph"
```

Así, cambiar la unidad en el selector del encabezado actualiza toda la app sin
volver a llamar a la API.

**Estados.** Toda petición debe mostrar cargando, error (con reintentar) y sin
resultados. Usen `EstadoCarga`, `EstadoError` y `EstadoVacio` de
`componentes/comunes/`. Para el clima de la ciudad activa ya existe
`componentes/clima/PanelClima.vue`, que hace todo esto.

**Abrir una ciudad.** Usen `usarNavegacion().abrirCiudad(ciudad)` para ir a su
ruta `/city/:id`.

## Estructura

```
src/
  almacenes/      Pinia: clima activo, unidades, favoritos e historial
  composables/    usarClima (consultas y reintento), usarNavegacion
  servicios/      Llamadas a Open-Meteo (clima y geocoding)
  utilidades/     Conversiones, íconos por código WMO, id de ciudad
  componentes/    Buscador, clima actual, pronósticos, gráficas, tarjetas
  vistas/         Una vista por ruta
  enrutador/      Rutas de Vue Router
```

## Equipo

- Itzayana Yaneth Guillen Suchiapa: buscador, geocoding, inicio, gráficas y estilos
- Miguel Angel Cota Gonzalez: servicio de clima, unidades, clima actual y estados
- Karen Maria Barrientos Valdez: rutas, favoritos, historial y detalle de ciudad
- Luis Carlos Perez Gomez: pronóstico por horas y de cinco días
