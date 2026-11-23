/**
 * PixelMarket · CMP-06 — Panel lateral del carrito (Cart Drawer).
 * Pasos 3 y 4 del Algoritmo 2: cálculo de totales y renderizado reactivo.
 */
import { formatearCOP } from '../services/storageService.js';
import { crear } from '../utils/dom.js';

const dialogo = document.getElementById('carrito');
const lista = document.getElementById('items-carrito');
const contador = document.getElementById('contador-carrito');
const unidades = document.getElementById('unidades-carrito');
const subtotalNodo = document.getElementById('subtotal-carrito');
const botonCarrito = document.getElementById('boton-carrito');
const botonPedido = document.getElementById('boton-pedido');
const botonVaciar = document.getElementById('boton-vaciar');

// Cierre por clic en el fondo; Escape lo gestiona <dialog> de forma nativa.
dialogo.addEventListener('click', (evento) => {
  if (evento.target === dialogo) cerrarCarrito();
});
dialogo.addEventListener('close', () => botonCarrito.focus());

/**
 * Paso 3: totalItems = Σ cantidad ; subtotal = Σ precio × cantidad.
 * @param {Array<{precio:number, cantidad:number}>} carrito
 */
export function calcularTotales(carrito) {
  return carrito.reduce(
    (acumulado, item) => ({
      totalItems: acumulado.totalItems + item.cantidad,
      subtotal: acumulado.subtotal + item.precio * item.cantidad,
    }),
    { totalItems: 0, subtotal: 0 },
  );
}

/**
 * Paso 4: pinta los ítems y actualiza contador e importes.
 * Conserva el foco del teclado en el mismo control tras volver a pintar.
 * @param {Array} carrito
 * @param {Map<string, Object>} indiceProductos  id → producto (para imagen y stock)
 */
export function renderizarCarrito(carrito, indiceProductos) {
  const { totalItems, subtotal } = calcularTotales(carrito);

  const enfocado = lista.contains(document.activeElement) ? document.activeElement.dataset : null;
  const focoPrevio = enfocado && { accion: enfocado.accion, id: enfocado.id };

  if (carrito.length === 0) {
    lista.replaceChildren(
      crear('li', { class: 'cart-empty' }, [
        crear('p', { text: 'Tu carrito está vacío.' }),
        crear('a', { href: '#catalogo', class: 'btn btn--secondary', 'data-cerrar-carrito': true, text: 'Explorar el catálogo' }),
      ]),
    );
  } else {
    lista.replaceChildren(...carrito.map((item) => crearItem(item, indiceProductos.get(item.id))));
  }

  contador.textContent = String(totalItems);
  contador.classList.remove('is-bump');
  void contador.offsetWidth; // reinicia la animación
  contador.classList.add('is-bump');
  botonCarrito.setAttribute('aria-label', `Abrir carrito, ${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}`);
  unidades.textContent = String(totalItems);
  subtotalNodo.textContent = formatearCOP(subtotal);
  botonPedido.disabled = carrito.length === 0;
  botonVaciar.hidden = carrito.length === 0;

  restaurarFoco(focoPrevio);
  return { totalItems, subtotal };
}

function crearItem(item, producto) {
  const stock = producto?.stock ?? item.cantidad;
  const idNombre = `carrito-${item.id}`;
  return crear('li', { class: 'cart-item', 'aria-labelledby': idNombre }, [
    crear('img', { src: producto?.imagen ?? '', alt: '', width: 64, height: 64 }),
    crear('div', {}, [
      crear('p', { class: 'cart-item__name', id: idNombre, text: item.nombre }),
      crear('p', { class: 'cart-item__unit', text: `${formatearCOP(item.precio)} c/u` }),
      crear('div', { class: 'cart-item__row' }, [
        crear('div', { class: 'qty', role: 'group', 'aria-label': `Cantidad de ${item.nombre}` }, [
          crear('button', {
            type: 'button',
            'data-accion': 'restar',
            'data-id': item.id,
            'aria-label': item.cantidad === 1 ? `Quitar ${item.nombre}` : `Reducir una unidad de ${item.nombre}`,
            text: '−',
          }),
          crear('output', { text: String(item.cantidad), 'aria-label': `${item.cantidad} unidades` }),
          crear('button', {
            type: 'button',
            'data-accion': 'sumar',
            'data-id': item.id,
            'aria-label': `Agregar una unidad de ${item.nombre}`,
            disabled: item.cantidad >= stock,
            text: '+',
          }),
        ]),
        crear('span', { class: 'cart-item__total', text: formatearCOP(item.precio * item.cantidad) }),
      ]),
      crear('button', {
        type: 'button',
        class: 'cart-item__remove',
        'data-accion': 'eliminar',
        'data-id': item.id,
        'aria-label': `Eliminar ${item.nombre} del carrito`,
        text: 'Eliminar',
      }),
    ]),
  ]);
}

function restaurarFoco(previo) {
  if (!previo || !dialogo.open) return;
  // Prioridad: mismo botón → otro control del mismo ítem → primer control de la lista → cerrar.
  const mismo =
    lista.querySelector(`[data-accion="${previo.accion}"][data-id="${previo.id}"]:not(:disabled)`) ??
    lista.querySelector(`[data-id="${previo.id}"]:not(:disabled)`);
  (mismo ?? lista.querySelector('button, a') ?? dialogo.querySelector('[data-cerrar-carrito]')).focus();
}

export function abrirCarrito() {
  if (dialogo.open) return;
  dialogo.showModal();
  dialogo.querySelector('.drawer__header [data-cerrar-carrito]').focus();
}

export function cerrarCarrito() {
  if (!dialogo.open) return;
  dialogo.close();
  botonCarrito.focus();
}
