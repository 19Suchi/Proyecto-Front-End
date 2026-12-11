// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
// Composable para consultar el clima de una ciudad.

import { storeToRefs } from 'pinia';

import { useAlmacenClima } from '../almacenes/almacenClima';
import { useAlmacenFavoritos } from '../almacenes/almacenFavoritos';
import { obtenerClimaPorCoordenadas } from '../servicios/servicioClima';
import { crearIdCiudad } from '../utilidades/idCiudad';

// Contador compartido: si el usuario cambia de ciudad rápido,
// una respuesta vieja no sobrescribe a la nueva.
let ultimaConsulta = 0;

export function usarClima() {
  const almacenClima = useAlmacenClima();
  const almacenFavoritos = useAlmacenFavoritos();

  const { climaActual, ciudadActiva, cargando, error, sinResultados } =
    storeToRefs(almacenClima);

  // Consulta el clima utilizando las coordenadas de una ciudad.
  async function cargarClimaCiudad(ciudad) {
    if (!ciudad || ciudad.latitud === undefined || ciudad.longitud === undefined) {
      almacenClima.limpiarEstado();
      return;
    }

    const consulta = ++ultimaConsulta;
    const ciudadConId = { ...ciudad, id: crearIdCiudad(ciudad) };

    almacenClima.iniciarCarga(ciudadConId);

    try {
      const datosClima = await obtenerClimaPorCoordenadas(
        ciudadConId.latitud,
        ciudadConId.longitud
      );

      if (consulta !== ultimaConsulta) return;

      almacenClima.guardarClima(datosClima);

      // Registra la ciudad únicamente cuando la consulta tuvo éxito.
      almacenFavoritos.registrarCiudad(ciudadConId);
    } catch (err) {
      if (consulta !== ultimaConsulta) return;

      almacenClima.guardarError(err?.message || 'Error al cargar el clima.');
    }
  }

  // Repite la consulta de la ciudad activa (botón "Reintentar").
  function reintentarCarga() {
    return cargarClimaCiudad(ciudadActiva.value);
  }

  return {
    climaActual,
    ciudadActiva,
    cargando,
    error,
    sinResultados,
    cargarClimaCiudad,
    reintentarCarga,
    limpiarEstado: almacenClima.limpiarEstado,
  };
}
