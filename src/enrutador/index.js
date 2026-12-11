// Proyecto: STORMIX
// Responsable: Karen Maria Barrientos Valdez
// Configuración de rutas con Vue Router.

import { createRouter, createWebHistory } from 'vue-router';

import PanelPrincipal from '../vistas/PanelPrincipal.vue';
import VistaPronostico from '../vistas/VistaPronostico.vue';
import VistaCiudades from '../vistas/VistaCiudades.vue';
import VistaFavoritas from '../vistas/VistaFavoritas.vue';
import DetalleCiudad from '../vistas/DetalleCiudad.vue';

// "seccion" es el nombre que se marca como activo en la barra lateral.
const rutas = [
  {
    path: '/',
    name: 'inicio',
    component: PanelPrincipal,
    meta: { titulo: 'Inicio', seccion: 'Inicio' },
  },
  {
    path: '/pronostico',
    name: 'pronostico',
    component: VistaPronostico,
    meta: { titulo: 'Pronóstico', seccion: 'Pronóstico' },
  },
  {
    path: '/ciudades',
    name: 'ciudades',
    component: VistaCiudades,
    meta: { titulo: 'Mis ciudades', seccion: 'Mis ciudades' },
  },
  {
    path: '/favoritos',
    name: 'favoritos',
    component: VistaFavoritas,
    meta: { titulo: 'Favoritos', seccion: 'Favoritos' },
  },
  {
    // Ruta dinámica: el id son las coordenadas de la ciudad ("32.5149_-117.0382").
    path: '/city/:id',
    name: 'detalle-ciudad',
    component: DetalleCiudad,
    meta: { titulo: 'Detalle de ciudad', seccion: 'Pronóstico' },
    props: (ruta) => ({
      id: ruta.params.id,
      nombre: ruta.query.nombre || '',
      pais: ruta.query.pais || '',
    }),
  },
  {
    // Cualquier otra dirección regresa al inicio.
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const enrutador = createRouter({
  history: createWebHistory(),
  routes: rutas,
  scrollBehavior: () => ({ top: 0 }),
});

// Título de la pestaña del navegador.
enrutador.afterEach((ruta) => {
  document.title = ruta.meta.titulo ? `${ruta.meta.titulo} · STORMIX` : 'STORMIX';
});

export default enrutador;
