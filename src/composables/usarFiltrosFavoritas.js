import { ref, computed } from 'vue'

export function usarFiltrosFavoritas(favoritas, climas) {

  const busqueda = ref('')
  const paisSeleccionado = ref('')
  const orden = ref('original')

  // Obtener los países sin repetir.
  const paises = computed(() => {
    return [...new Set(
      favoritas.value.map(ciudad => ciudad.pais).filter(Boolean)
    )].sort()
  })

  // Filtrar y ordenar las ciudades favoritas.
  const ciudadesFiltradas = computed(() => {

    let ciudades = [...favoritas.value]

    const texto = busqueda.value.trim().toLowerCase()

    // Buscar por nombre.
    if (texto) {
      ciudades = ciudades.filter(ciudad =>
        ciudad.nombre.toLowerCase().includes(texto)
      )
    }

    // Filtrar por país.
    if (paisSeleccionado.value) {
      ciudades = ciudades.filter(ciudad =>
        ciudad.pais === paisSeleccionado.value
      )
    }

    // Ordenar alfabéticamente.
    if (orden.value === 'nombre') {
      ciudades.sort((a, b) =>
        a.nombre.localeCompare(b.nombre)
      )
    }

    // Ordenar por temperatura.
    if (orden.value === 'temperatura') {
      ciudades.sort((a, b) => {
        const tempA = climas.value[a.id]?.datos?.temperatura
        const tempB = climas.value[b.id]?.datos?.temperatura

        return (tempB ?? -Infinity) - (tempA ?? -Infinity)
          || a.nombre.localeCompare(b.nombre)
      })
    }

    return ciudades
  })

  // Contar las ciudades visibles.
  const totalVisibles = computed(() =>
    ciudadesFiltradas.value.length
  )

  // Restablecer los filtros.
  function limpiarFiltros() {
    busqueda.value = ''
    paisSeleccionado.value = ''
    orden.value = 'original'
  }

  return {
    busqueda,
    paisSeleccionado,
    orden,
    paises,
    ciudadesFiltradas,
    totalVisibles,
    limpiarFiltros
  }
}
