/**
 * PixelMarket · CMP-05 — Modal de vista rápida y ficha técnica.
 * Usa <dialog>.showModal(): el navegador aporta aria-modal, el atrapado de
 * foco y el cierre con Escape. Este módulo devuelve el foco al disparador.
 */
import { CATEGORIAS } from '../data/products.js';
import { formatearCOP, formatearUSD } from '../services/storageService.js';
import { crear } from '../utils/dom.js';

const dialogo = document.getElementById('modal-producto');
const contenido = document.getElementById('modal-contenido');
let disparador = null;

// Cerrar al hacer clic sobre el fondo (fuera del contenido).
dialogo.addEventListener('click', (evento) => {
  if (evento.target === dialogo) cerrarModal();
});

// Devolver el foco al elemento que abrió el modal (WCAG 2.4.3).
// Se llama al cerrar por código y también en el evento "close" (cierre con Escape).
function devolverFoco() {
  if (disparador?.isConnected) disparador.focus();
  disparador = null;
}
dialogo.addEventListener('close', devolverFoco);

/**
 * Abre la ficha técnica de un producto.
 * @param {Object} producto
 * @param {Object} opciones
 * @param {number} opciones.enCarrito  unidades ya agregadas
 * @param {Function} opciones.onAgregar  (id, cantidad) => void
 * @param {HTMLElement} [opciones.origen]  botón que abrió el modal
 * @param {{valor:number, fecha:string}|null} [opciones.trm]  TRM del servicio web
 */
export function abrirModal(producto, { enCarrito, onAgregar, origen, trm = null }) {
  disparador = origen ?? document.activeElement;
  const maximo = Math.max(0, producto.stock - enCarrito);
  let cantidad = maximo > 0 ? 1 : 0;

  const salida = crear('output', { id: 'modal-cantidad', 'aria-live': 'polite', text: String(cantidad) });
  const botonMenos = crear('button', { type: 'button', 'aria-label': 'Disminuir cantidad', text: '−' });
  const botonMas = crear('button', { type: 'button', 'aria-label': 'Aumentar cantidad', text: '+' });
  const botonAgregar = crear('button', { type: 'button', class: 'btn btn--primary btn--lg' });

  const sincronizar = () => {
    salida.textContent = String(cantidad);
    botonMenos.disabled = cantidad <= 1;
    botonMas.disabled = cantidad >= maximo;
    botonAgregar.disabled = maximo === 0;
    botonAgregar.textContent =
      maximo === 0
        ? producto.stock === 0 ? 'Agotado' : 'Stock máximo en tu carrito'
        : `Agregar · ${formatearCOP(producto.precio * cantidad)}`;
  };

  botonMenos.addEventListener('click', () => { cantidad = Math.max(1, cantidad - 1); sincronizar(); });
  botonMas.addEventListener('click', () => { cantidad = Math.min(maximo, cantidad + 1); sincronizar(); });
  botonAgregar.addEventListener('click', () => {
    onAgregar(producto.id, cantidad);
    cerrarModal();
  });

  const filasFicha = Object.entries(producto.especificaciones).flatMap(([clave, valor]) => [
    crear('dt', { text: clave }),
    crear('dd', { text: valor }),
  ]);

  contenido.replaceChildren(
    crear('button', {
      type: 'button',
      class: 'icon-btn modal__close',
      'aria-label': 'Cerrar vista rápida',
      onclick: cerrarModal,
      text: '✕',
    }),
    crear('div', { class: 'modal__media' }, [
      crear('img', { src: producto.imagen, alt: producto.alt, width: 400, height: 300 }),
    ]),
    crear('div', { class: 'modal__info' }, [
      crear('span', { class: 'tag', text: CATEGORIAS[producto.categoria] }),
      crear('h2', { id: 'modal-titulo', text: producto.nombre }),
      crear('p', { class: 'modal__price', text: formatearCOP(producto.precio) }),
      trm &&
        crear('p', {
          class: 'modal__usd',
          text: `Referencia: ≈ ${formatearUSD(producto.precio, trm.valor)} con la TRM de hoy. El cobro siempre es en pesos colombianos.`,
        }),
      crear('p', { class: 'card__summary', text: producto.resumen }),
      crear('h3', { class: 'visually-hidden', text: 'Ficha técnica' }),
      crear('dl', { class: 'specs' }, filasFicha),
      crear('p', {
        class: 'card__stock',
        text: producto.stock === 0 ? 'Sin unidades disponibles' : `${producto.stock} unidades disponibles · Precio final con IVA`,
      }),
      crear('div', { class: 'modal__buy' }, [
        crear('div', { class: 'field' }, [
          crear('span', { id: 'etiqueta-cantidad', text: 'Cantidad' }),
          crear('div', { class: 'qty', role: 'group', 'aria-labelledby': 'etiqueta-cantidad' }, [
            botonMenos,
            salida,
            botonMas,
          ]),
        ]),
        botonAgregar,
      ]),
    ]),
  );

  sincronizar();
  dialogo.showModal();
  // Foco inicial en la acción principal (o en cerrar si está agotado).
  (botonAgregar.disabled ? contenido.querySelector('.modal__close') : botonAgregar).focus();
}

export function cerrarModal() {
  if (!dialogo.open) return;
  dialogo.close();
  devolverFoco();
}
