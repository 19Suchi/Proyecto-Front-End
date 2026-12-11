// Proyecto: STORMIX
// Navegación común a la ruta dinámica de una ciudad.

import { useRouter } from 'vue-router';
import { crearIdCiudad } from '../utilidades/idCiudad';

export function usarNavegacion() {
  const router = useRouter();

  // Abre /city/:id con el nombre y país en la query para mostrarlos de inmediato.
  function abrirCiudad(ciudad) {
    if (!ciudad) return;

    return router.push({
      name: 'detalle-ciudad',
      params: { id: crearIdCiudad(ciudad) },
      query: {
        nombre: ciudad.nombre || '',
        pais: ciudad.pais || '',
      },
    });
  }

  return { abrirCiudad };
}
