// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Almacén de ciudades consultadas y favoritas.

import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { crearIdCiudad } from '../utilidades/idCiudad';

const CLAVE_STORAGE = 'stormix-ciudades';

// Comprueba que la ciudad tenga coordenadas.
function tieneCoordenadas(ciudad) {
  return ciudad && ciudad.latitud !== undefined && ciudad.longitud !== undefined;
}

// Recalcula el id de cada ciudad guardada (por si se guardó con el formato anterior)
// y elimina duplicados.
function normalizarLista(lista) {
  const vistos = new Set();

  return (Array.isArray(lista) ? lista : [])
    .filter(tieneCoordenadas)
    .map((ciudad) => ({ ...ciudad, id: crearIdCiudad(ciudad) }))
    .filter((ciudad) => {
      if (vistos.has(ciudad.id)) return false;
      vistos.add(ciudad.id);
      return true;
    });
}

// Recupera las listas guardadas en el navegador.
function recuperarDatos() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_STORAGE) || 'null');
    return {
      consultadas: normalizarLista(datos?.consultadas),
      favoritas: normalizarLista(datos?.favoritas),
    };
  } catch {
    return { consultadas: [], favoritas: [] };
  }
}

export const useAlmacenFavoritos = defineStore('favoritos', () => {
  const datosGuardados = recuperarDatos();

  // Historial de ciudades que el usuario ha consultado.
  const ciudadesConsultadas = ref(datosGuardados.consultadas);

  // Ciudades que el usuario ha marcado como favoritas.
  const favoritas = ref(datosGuardados.favoritas);

  // Guarda automáticamente los cambios en el navegador.
  watch(
    [ciudadesConsultadas, favoritas],
    () => {
      try {
        localStorage.setItem(
          CLAVE_STORAGE,
          JSON.stringify({
            consultadas: ciudadesConsultadas.value,
            favoritas: favoritas.value,
          })
        );
      } catch {
        // Ignora errores si el navegador restringe el almacenamiento.
      }
    },
    { deep: true }
  );

  // Registra una ciudad después de consultar su clima correctamente.
  function registrarCiudad(ciudad) {
    if (!tieneCoordenadas(ciudad)) return;

    const id = crearIdCiudad(ciudad);

    // Evita duplicados y coloca la consulta más reciente al principio.
    ciudadesConsultadas.value = [
      { ...ciudad, id, fechaConsulta: new Date().toISOString() },
      ...ciudadesConsultadas.value.filter((elemento) => elemento.id !== id),
    ];
  }

  // Agrega una ciudad a favoritos (sin duplicados).
  function agregarFavorito(ciudad) {
    if (!tieneCoordenadas(ciudad) || esFavorita(ciudad)) return;

    const { fechaConsulta, ...datos } = ciudad;
    favoritas.value.push({ ...datos, id: crearIdCiudad(ciudad) });
  }

  // Elimina una ciudad de favoritos.
  function eliminarFavorito(id) {
    favoritas.value = favoritas.value.filter((ciudad) => ciudad.id !== id);
  }

  // Agrega o quita una ciudad de favoritos.
  function alternarFavorito(ciudad) {
    if (!tieneCoordenadas(ciudad)) return;

    if (esFavorita(ciudad)) {
      eliminarFavorito(crearIdCiudad(ciudad));
    } else {
      agregarFavorito(ciudad);
    }
  }

  // Comprueba si una ciudad ya está guardada como favorita.
  function esFavorita(ciudad) {
    if (!tieneCoordenadas(ciudad)) return false;

    const id = crearIdCiudad(ciudad);
    return favoritas.value.some((elemento) => elemento.id === id);
  }

  // Busca una ciudad guardada (favorita o del historial) por su id.
  function buscarCiudadPorId(id) {
    return (
      favoritas.value.find((ciudad) => ciudad.id === id) ||
      ciudadesConsultadas.value.find((ciudad) => ciudad.id === id) ||
      null
    );
  }

  // Elimina una ciudad del historial de consultas.
  function eliminarCiudadConsultada(id) {
    ciudadesConsultadas.value = ciudadesConsultadas.value.filter(
      (ciudad) => ciudad.id !== id
    );
  }

  return {
    ciudadesConsultadas,
    favoritas,
    registrarCiudad,
    agregarFavorito,
    eliminarFavorito,
    alternarFavorito,
    esFavorita,
    buscarCiudadPorId,
    eliminarCiudadConsultada,
  };
});
