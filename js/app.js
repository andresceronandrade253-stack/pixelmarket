/**
 * PixelMarket · Controlador principal.
 * Orquesta el estado (filtros + carrito) y conecta los eventos de la interfaz
 * con los componentes. Los módulos de vista no conocen el estado global.
 */
import { PRODUCTOS } from './data/products.js';
import { cargarCarrito, guardarCarrito, formatearCOP } from './services/storageService.js';
import { filtrarCatalogo, renderizarCatalogo, actualizarDisponibilidad } from './components/catalogView.js';
import { abrirModal } from './components/modalView.js';
import { renderizarCarrito, abrirCarrito, cerrarCarrito } from './components/cartDrawerView.js';

// ---------------------------------------------------------------------------
// Referencias al DOM
// ---------------------------------------------------------------------------
const dom = {
  grid: document.getElementById('grid-productos'),
  estado: document.getElementById('estado-catalogo'),
  busqueda: document.getElementById('campo-busqueda'),
  formBusqueda: document.getElementById('form-busqueda'),
  filtros: document.getElementById('filtros-categoria'),
  orden: document.getElementById('orden-catalogo'),
  botonCarrito: document.getElementById('boton-carrito'),
  dialogoCarrito: document.getElementById('carrito'),
  itemsCarrito: document.getElementById('items-carrito'),
  botonPedido: document.getElementById('boton-pedido'),
  botonVaciar: document.getElementById('boton-vaciar'),
  anuncios: document.getElementById('anuncios'),
  toast: document.getElementById('toast'),
};

// ---------------------------------------------------------------------------
// Estado de la aplicación
// ---------------------------------------------------------------------------
/** Índice id → producto para búsquedas O(1). */
const indiceProductos = new Map(PRODUCTOS.map((p) => [p.id, p]));

const estadoCatalogo = {
  categoriaActiva: 'todos',
  terminoBusqueda: '',
  criterioOrden: 'destacados',
};

/** Carrito restaurado y validado contra el catálogo vigente (precios y stock). */
let carrito = cargarCarrito()
  .filter((item) => indiceProductos.has(item.id) && Number.isInteger(item.cantidad) && item.cantidad > 0)
  .map((item) => {
    const producto = indiceProductos.get(item.id);
    return { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: Math.min(item.cantidad, producto.stock) };
  })
  .filter((item) => item.cantidad > 0);

const cantidadEnCarrito = (id) => carrito.find((item) => item.id === id)?.cantidad ?? 0;

// ---------------------------------------------------------------------------
// Algoritmo 1 · FiltrarYRenderizarCatalogo
// ---------------------------------------------------------------------------
function filtrarYRenderizarCatalogo() {
  const { categoriaActiva, terminoBusqueda, criterioOrden } = estadoCatalogo;
  const resultado = filtrarCatalogo(PRODUCTOS, categoriaActiva, terminoBusqueda, criterioOrden);
  renderizarCatalogo({ grid: dom.grid, estado: dom.estado, productos: resultado, cantidadEnCarrito });
}

// ---------------------------------------------------------------------------
// Algoritmo 2 · GestionarCarrito(accion, productoId, cantidadDelta)
// ---------------------------------------------------------------------------
/**
 * @param {"AGREGAR"|"ACTUALIZAR"|"ELIMINAR"|"VACIAR"} accion
 * @param {string} [productoId]
 * @param {number} [cantidadDelta=1]  En AGREGAR: unidades a sumar. En ACTUALIZAR: +1 / -1.
 * @returns {string} mensaje anunciado al usuario
 */
function gestionarCarrito(accion, productoId, cantidadDelta = 1) {
  const producto = indiceProductos.get(productoId);
  const item = carrito.find((i) => i.id === productoId);
  let mensaje = '';

  // 1. Según la acción
  switch (accion) {
    case 'AGREGAR': {
      if (!producto || producto.stock === 0) {
        mensaje = 'Producto agotado.';
        break;
      }
      if (item) {
        if (item.cantidad + cantidadDelta <= producto.stock) {
          item.cantidad += cantidadDelta;
          mensaje = `${producto.nombre}: ahora tienes ${item.cantidad} en el carrito.`;
        } else {
          mensaje = `Solo hay ${producto.stock} unidades de ${producto.nombre}. Ya alcanzaste el máximo.`;
        }
      } else {
        const cantidad = Math.min(cantidadDelta, producto.stock);
        carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad });
        mensaje = `${producto.nombre} agregado al carrito.`;
      }
      break;
    }
    case 'ACTUALIZAR': {
      if (!item) break;
      const nuevaCantidad = item.cantidad + cantidadDelta;
      if (nuevaCantidad <= 0) {
        carrito = carrito.filter((i) => i.id !== productoId);
        mensaje = `${item.nombre} eliminado del carrito.`;
      } else if (nuevaCantidad <= producto.stock) {
        item.cantidad = nuevaCantidad;
        mensaje = `${item.nombre}: ${nuevaCantidad} ${nuevaCantidad === 1 ? 'unidad' : 'unidades'}.`;
      } else {
        mensaje = `Stock máximo de ${item.nombre} alcanzado.`;
      }
      break;
    }
    case 'ELIMINAR':
      carrito = carrito.filter((i) => i.id !== productoId);
      mensaje = item ? `${item.nombre} eliminado del carrito.` : '';
      break;
    case 'VACIAR':
      carrito = [];
      mensaje = 'Carrito vacío.';
      break;
    default:
      throw new Error(`Acción de carrito no soportada: ${accion}`);
  }

  // 2. Persistir en localStorage ("pixelmarket_cart_v1")
  guardarCarrito(carrito);

  // 3 y 4. Calcular totales y renderizar #items-carrito, #contador-carrito, #subtotal-carrito
  const { subtotal } = renderizarCarrito(carrito, indiceProductos);
  actualizarDisponibilidad(dom.grid, indiceProductos, cantidadEnCarrito);

  // 5. Anunciar el cambio en la región aria-live
  if (mensaje) anunciar(`${mensaje} Subtotal: ${formatearCOP(subtotal)}.`);
  return mensaje;
}

// ---------------------------------------------------------------------------
// Utilidades de retroalimentación
// ---------------------------------------------------------------------------
let temporizadorToast;
function anunciar(texto, { visual = false } = {}) {
  // Vaciar y reasignar fuerza a los lectores de pantalla a repetir mensajes iguales.
  dom.anuncios.textContent = '';
  setTimeout(() => { dom.anuncios.textContent = texto; }, 50);
  if (visual) mostrarToast(texto);
}

function mostrarToast(texto) {
  dom.toast.textContent = texto;
  dom.toast.classList.add('is-visible');
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => dom.toast.classList.remove('is-visible'), 2800);
}

function debounce(fn, espera = 200) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), espera);
  };
}

function seleccionarCategoria(categoria) {
  estadoCatalogo.categoriaActiva = categoria;
  for (const chip of dom.filtros.querySelectorAll('[data-categoria]')) {
    chip.setAttribute('aria-pressed', String(chip.dataset.categoria === categoria));
  }
}

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------
// CMP-01 · Búsqueda en tiempo real (con debounce para no repintar en cada tecla)
dom.busqueda.addEventListener(
  'input',
  debounce(() => {
    estadoCatalogo.terminoBusqueda = dom.busqueda.value;
    filtrarYRenderizarCatalogo();
  }),
);
dom.formBusqueda.addEventListener('submit', (evento) => {
  evento.preventDefault();
  estadoCatalogo.terminoBusqueda = dom.busqueda.value;
  filtrarYRenderizarCatalogo();
  document.getElementById('catalogo').scrollIntoView();
});

// CMP-03 · Filtros por categoría y ordenamiento
dom.filtros.addEventListener('click', (evento) => {
  const chip = evento.target.closest('[data-categoria]');
  if (!chip) return;
  seleccionarCategoria(chip.dataset.categoria);
  filtrarYRenderizarCatalogo();
});
dom.orden.addEventListener('change', () => {
  estadoCatalogo.criterioOrden = dom.orden.value;
  filtrarYRenderizarCatalogo();
});

// CMP-04 · Delegación de eventos en la cuadrícula
dom.grid.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (!boton) return;
  const { accion, id } = boton.dataset;

  if (accion === 'agregar') {
    if (boton.getAttribute('aria-disabled') === 'true') {
      const producto = indiceProductos.get(id);
      anunciar(producto.stock === 0 ? `${producto.nombre} está agotado.` : `Ya tienes todas las unidades disponibles de ${producto.nombre}.`, { visual: true });
      return;
    }
    const mensaje = gestionarCarrito('AGREGAR', id, 1);
    mostrarToast(mensaje);
  } else if (accion === 'vista-rapida') {
    abrirModal(indiceProductos.get(id), {
      enCarrito: cantidadEnCarrito(id),
      origen: boton,
      onAgregar: (productoId, cantidad) => mostrarToast(gestionarCarrito('AGREGAR', productoId, cantidad)),
    });
  } else if (accion === 'restablecer') {
    dom.busqueda.value = '';
    dom.orden.value = 'destacados';
    estadoCatalogo.terminoBusqueda = '';
    estadoCatalogo.criterioOrden = 'destacados';
    seleccionarCategoria('todos');
    filtrarYRenderizarCatalogo();
    dom.filtros.querySelector('[data-categoria="todos"]').focus();
  }
});

// CMP-06 · Carrito
dom.botonCarrito.addEventListener('click', abrirCarrito);
dom.dialogoCarrito.addEventListener('click', (evento) => {
  if (evento.target.closest('[data-cerrar-carrito]')) cerrarCarrito();
});
dom.itemsCarrito.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (!boton) return;
  const { accion, id } = boton.dataset;
  if (accion === 'sumar') gestionarCarrito('ACTUALIZAR', id, +1);
  else if (accion === 'restar') gestionarCarrito('ACTUALIZAR', id, -1);
  else if (accion === 'eliminar') gestionarCarrito('ELIMINAR', id);
});
dom.botonVaciar.addEventListener('click', () => {
  // Confirmación para una acción destructiva (ISO 9241-110: tolerancia a errores).
  if (window.confirm('¿Seguro que deseas vaciar el carrito?')) {
    gestionarCarrito('VACIAR');
    dom.dialogoCarrito.querySelector('[data-cerrar-carrito]').focus();
  }
});
dom.botonPedido.addEventListener('click', () => {
  // Checkout simulado (Fase 4 ampliará este flujo con formulario y factura digital).
  const { length } = carrito;
  if (length === 0) return;
  const numeroPedido = `PM-${Date.now().toString().slice(-6)}`;
  gestionarCarrito('VACIAR');
  cerrarCarrito();
  anunciar(`Pedido simulado ${numeroPedido} registrado. Tu factura digital llegará a tu correo.`, { visual: true });
});

// ---------------------------------------------------------------------------
// Inicialización
// ---------------------------------------------------------------------------
document.getElementById('anio-actual').textContent = String(new Date().getFullYear());
filtrarYRenderizarCatalogo();
renderizarCarrito(carrito, indiceProductos);
