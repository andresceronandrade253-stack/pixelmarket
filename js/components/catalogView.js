/**
 * PixelMarket · CMP-03 / CMP-04 — Catálogo.
 * Implementa el Algoritmo 1: FiltrarYRenderizarCatalogo (docs/algoritmos.md §1).
 */
import { CATEGORIAS } from '../data/products.js';
import { formatearCOP } from '../services/storageService.js';
import { crear, normalizar } from '../utils/dom.js';

const UMBRAL_STOCK_BAJO = 3;

/**
 * Pasos 1 a 3 del Algoritmo 1 (función pura, sin efectos sobre el DOM).
 * @param {Array} listaProductos
 * @param {string} categoriaActiva  "todos" | clave de CATEGORIAS
 * @param {string} terminoBusqueda
 * @param {string} criterioOrden    "destacados" | "precio-asc" | "precio-desc"
 * @returns {Array} nuevo arreglo filtrado y ordenado
 */
export function filtrarCatalogo(listaProductos, categoriaActiva, terminoBusqueda, criterioOrden) {
  // 1. Limpiar el término (minúsculas, sin espacios extremos y sin tildes).
  const termino = normalizar(terminoBusqueda);

  // 2. Filtrar por categoría Y por coincidencia en nombre o etiquetas.
  const resultado = listaProductos.filter((producto) => {
    const coincideCategoria = categoriaActiva === 'todos' || producto.categoria === categoriaActiva;
    const coincideTermino =
      termino === '' ||
      normalizar(producto.nombre).includes(termino) ||
      producto.etiquetas.some((etiqueta) => normalizar(etiqueta).includes(termino));
    return coincideCategoria && coincideTermino;
  });

  // 3. Ordenar según el criterio. "destacados" conserva el orden editorial
  //    pero sube los productos destacados (sort es estable desde ES2019).
  if (criterioOrden === 'precio-asc') {
    resultado.sort((a, b) => a.precio - b.precio);
  } else if (criterioOrden === 'precio-desc') {
    resultado.sort((a, b) => b.precio - a.precio);
  } else {
    resultado.sort((a, b) => Number(b.destacado) - Number(a.destacado));
  }
  return resultado;
}

/**
 * Pasos 4 y 5 del Algoritmo 1: pinta las tarjetas o el estado vacío.
 * @param {Object} params
 * @param {HTMLElement} params.grid    #grid-productos
 * @param {HTMLElement} params.estado  #estado-catalogo (role="status")
 * @param {Array} params.productos     resultado de filtrarCatalogo
 * @param {Function} params.cantidadEnCarrito  id → unidades ya en el carrito
 */
export function renderizarCatalogo({ grid, estado, productos, cantidadEnCarrito }) {
  // 4. Vaciar el contenedor.
  grid.replaceChildren();

  // 5. Estado vacío o lista de tarjetas.
  if (productos.length === 0) {
    grid.append(
      crear('div', { class: 'empty-state' }, [
        crear('h3', { text: 'Sin resultados' }),
        crear('p', { text: 'Prueba con otra palabra o cambia la categoría.' }),
        crear('button', {
          type: 'button',
          class: 'btn btn--secondary',
          'data-accion': 'restablecer',
          text: 'Restablecer filtros',
        }),
      ]),
    );
    estado.textContent = 'No se encontraron productos disponibles.';
    return;
  }

  const fragmento = document.createDocumentFragment();
  for (const producto of productos) {
    fragmento.append(crearTarjeta(producto, cantidadEnCarrito(producto.id)));
  }
  grid.append(fragmento);
  estado.textContent = `Mostrando ${productos.length} ${productos.length === 1 ? 'producto' : 'productos'}.`;
}

/**
 * Sincroniza los botones "Agregar" con el carrito sin volver a pintar la
 * cuadrícula (así el foco del teclado no se pierde tras cada clic).
 * @param {HTMLElement} grid
 * @param {Map<string, Object>} indiceProductos  id → producto
 * @param {Function} cantidadEnCarrito
 */
export function actualizarDisponibilidad(grid, indiceProductos, cantidadEnCarrito) {
  for (const boton of grid.querySelectorAll('[data-accion="agregar"]')) {
    const producto = indiceProductos.get(boton.dataset.id);
    const bloqueado = producto.stock === 0 || cantidadEnCarrito(producto.id) >= producto.stock;
    if (bloqueado) boton.setAttribute('aria-disabled', 'true');
    else boton.removeAttribute('aria-disabled');
  }
}

/**
 * CMP-04: construye el <article> de un producto.
 * @param {Object} producto
 * @param {number} enCarrito  unidades ya agregadas (para deshabilitar al llegar al stock)
 */
function crearTarjeta(producto, enCarrito) {
  const idTitulo = `titulo-${producto.id}`;
  const agotado = producto.stock === 0;
  const sinCupo = !agotado && enCarrito >= producto.stock;

  let textoStock = `${producto.stock} disponibles`;
  if (agotado) textoStock = 'Agotado';
  else if (producto.stock <= UMBRAL_STOCK_BAJO) textoStock = `¡Últimas ${producto.stock} unidades!`;

  return crear('article', { class: 'card', 'aria-labelledby': idTitulo }, [
    crear('div', { class: 'card__media' }, [
      crear('img', {
        src: producto.imagen,
        alt: producto.alt,
        width: 400,
        height: 300,
        loading: 'lazy',
        decoding: 'async',
      }),
      producto.destacado && crear('span', { class: 'tag tag--featured', text: 'Destacado' }),
    ]),
    crear('div', { class: 'card__body' }, [
      crear('span', { class: 'tag', text: CATEGORIAS[producto.categoria] }),
      crear('h3', { class: 'card__title', id: idTitulo, text: producto.nombre }),
      crear('p', { class: 'card__summary', text: producto.resumen }),
      crear('p', { class: 'card__price', text: formatearCOP(producto.precio) }),
      crear('p', {
        class: `card__stock${producto.stock <= UMBRAL_STOCK_BAJO ? ' is-low' : ''}`,
        text: textoStock,
      }),
    ]),
    crear('div', { class: 'card__actions' }, [
      crear('button', {
        type: 'button',
        class: 'btn btn--ghost',
        'data-accion': 'vista-rapida',
        'data-id': producto.id,
        'aria-haspopup': 'dialog',
        'aria-label': `Vista rápida de ${producto.nombre}`,
        text: 'Vista rápida',
      }),
      crear('button', {
        type: 'button',
        class: 'btn btn--primary',
        'data-accion': 'agregar',
        'data-id': producto.id,
        'aria-label': agotado
          ? `${producto.nombre} agotado`
          : `Agregar ${producto.nombre} al carrito`,
        'aria-disabled': agotado || sinCupo ? 'true' : null,
        text: agotado ? 'Agotado' : 'Agregar',
      }),
    ]),
  ]);
}
