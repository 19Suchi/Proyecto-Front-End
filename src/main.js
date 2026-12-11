// Proyecto: STORMIX
// Archivo principal de inicialización.

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import enrutador from './enrutador';

import './estilos/estilosGlobales.css';

// Crear la aplicación.
const aplicacion = createApp(App);

// Registrar Pinia y Vue Router.
aplicacion.use(createPinia());
aplicacion.use(enrutador);

// Mostrar la aplicación.
aplicacion.mount('#app');
