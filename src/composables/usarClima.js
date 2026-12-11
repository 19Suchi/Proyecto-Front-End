// Proyecto: STORMIX
// Responsable: Miguel Angel Cota Gonzalez
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useAlmacenClima } from '../almacenes/almacenClima';
import { useAlmacenConfiguracion } from '../almacenes/almacenConfiguracion';
import {
  buscarCiudadesPorNombre,
  obtenerClimaPorCoordenadas,
} from '../servicios/servicioClima';

// Composable para que las vistas carguen el clima de forma facil y manejen los estados
export function usarClima() {
  const almacenClima = useAlmacenClima();
  const almacenConfig = useAlmacenConfiguracion();

  const { climaActual, ciudadActiva, cargando, error, sinResultados } =
    storeToRefs(almacenClima);
  const { unidadTemperatura, unidadViento } = storeToRefs(almacenConfig);

  // Guarda la ultima peticion por si el usuario presiona reintentar
  const ultimaConsulta = ref(null);

  // Carga el clima a partir de un objeto ciudad con { nombre, pais, latitud, longitud }
  async function cargarClimaCiudad(ciudad) {
    if (!ciudad || ciudad.latitud === undefined || ciudad.longitud === undefined) {
      almacenClima.limpiarEstado();
      return;
    }

    ultimaConsulta.value = { tipo: 'ciudad', valor: ciudad };
    almacenClima.iniciarCarga();

    try {
      const datosClima = await obtenerClimaPorCoordenadas(
        ciudad.latitud,
        ciudad.longitud,
        {
          unidadTemperatura: unidadTemperatura.value,
          unidadViento: unidadViento.value,
        }
      );

      almacenClima.guardarClima(datosClima, ciudad);
    } catch (err) {
      almacenClima.guardarError(err?.message || 'Error al cargar el clima.');
    }
  }

  // Busca la primera coincidencia por nombre de ciudad y carga su clima
  async function buscarYCargrarCiudad(nombreCiudad) {
    const texto = nombreCiudad?.trim();
    if (!texto) {
      almacenClima.limpiarEstado();
      return;
    }

    ultimaConsulta.value = { tipo: 'nombre', valor: texto };
    almacenClima.iniciarCarga();

    try {
      const resultados = await buscarCiudadesPorNombre(texto);

      if (!resultados.length) {
        almacenClima.guardarClima(null, null);
        return;
      }

      const primera = resultados[0];
      const ciudadFormateada = {
        nombre: primera.name,
        pais: primera.country || '',
        latitud: primera.latitude,
        longitud: primera.longitude,
      };

      await cargarClimaCiudad(ciudadFormateada);
    } catch (err) {
      almacenClima.guardarError(err?.message || 'Error al buscar la ciudad.');
    }
  }

  // Vuelve a pedir el clima de la ciudad activa o de la ultima busqueda (util para el boton de reintentar)
  async function reintentarCarga() {
    if (ultimaConsulta.value?.tipo === 'nombre') {
      await buscarYCargrarCiudad(ultimaConsulta.value.valor);
      return;
    }
    if (ultimaConsulta.value?.tipo === 'ciudad') {
      await cargarClimaCiudad(ultimaConsulta.value.valor);
      return;
    }
    if (ciudadActiva.value) {
      await cargarClimaCiudad(ciudadActiva.value);
    }
  }

  return {
    climaActual,
    ciudadActiva,
    cargando,
    error,
    sinResultados,
    cargarClimaCiudad,
    buscarYCargrarCiudad,
    reintentarCarga,
    limpiarEstado: almacenClima.limpiarEstado,
  };
}