/**
 * PixelMarket · Datos de referencia del catálogo.
 * Desde la EV02 los productos ya no viven aquí: se consumen como servicio web
 * desde `api/productos.json` (ver js/services/apiService.js). Este módulo
 * conserva solo los datos estáticos de presentación.
 */

/** Etiquetas visibles de cada categoría (clave interna → texto). */
export const CATEGORIAS = Object.freeze({
  perifericos: 'Periféricos',
  audio: 'Audio',
  almacenamiento: 'Almacenamiento',
  componentes: 'Componentes',
});

/** Icono de Bootstrap Icons asociado a cada categoría (framework por CDN). */
export const ICONOS_CATEGORIA = Object.freeze({
  todos: 'bi-grid-3x3-gap',
  perifericos: 'bi-keyboard',
  audio: 'bi-headphones',
  almacenamiento: 'bi-device-ssd',
  componentes: 'bi-cpu',
});
