/**
 * PixelMarket · CMP-08 — Carrusel de destacados.
 * Integra el framework Swiper (cargado por CDN en index.html) para no
 * reprogramar desde cero el deslizamiento táctil, la paginación y la
 * accesibilidad del carrusel: se reutiliza un componente probado.
 */
import { CATEGORIAS } from '../data/products.js';
import { formatearCOP } from '../services/storageService.js';
import { crear } from '../utils/dom.js';

/**
 * Pinta una diapositiva por producto destacado e inicializa Swiper.
 * Si el CDN no cargó (sin conexión), el carrusel queda como una fila con
 * desplazamiento horizontal: la información sigue disponible.
 * @param {HTMLElement} contenedor  .swiper-wrapper
 * @param {Array} productos
 */
export function renderizarCarrusel(contenedor, productos) {
  const destacados = productos.filter((p) => p.destacado);

  contenedor.replaceChildren(
    ...destacados.map((producto) =>
      crear('div', { class: 'swiper-slide' }, [
        crear('article', { class: 'promo', 'aria-labelledby': `promo-${producto.id}` }, [
          crear('img', { src: producto.imagen, alt: '', width: 400, height: 300, loading: 'lazy' }),
          crear('div', { class: 'promo__body' }, [
            crear('span', { class: 'tag', text: CATEGORIAS[producto.categoria] }),
            crear('h3', { class: 'promo__title', id: `promo-${producto.id}`, text: producto.nombre }),
            crear('p', { class: 'promo__price', text: formatearCOP(producto.precio) }),
            crear('button', {
              type: 'button',
              class: 'btn btn--secondary',
              'data-accion': 'vista-rapida',
              'data-id': producto.id,
              'aria-haspopup': 'dialog',
              'aria-label': `Ver ficha técnica de ${producto.nombre}`,
              text: 'Ver ficha técnica',
            }),
          ]),
        ]),
      ]),
    ),
  );

  const seccion = contenedor.closest('.ofertas');
  if (typeof window.Swiper !== 'function') {
    seccion.classList.add('ofertas--sin-framework');
    return null;
  }

  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return new window.Swiper(seccion.querySelector('.ofertas__swiper'), {
    slidesPerView: 1.1,
    spaceBetween: 16,
    speed: reducirMovimiento ? 0 : 400,
    grabCursor: true,
    watchOverflow: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: {
      prevEl: seccion.querySelector('.ofertas__prev'),
      nextEl: seccion.querySelector('.ofertas__next'),
    },
    pagination: { el: seccion.querySelector('.ofertas__pagination'), clickable: true },
    breakpoints: {
      600: { slidesPerView: 2.1 },
      900: { slidesPerView: 3 },
    },
    // Módulo de accesibilidad de Swiper, traducido al español.
    a11y: {
      enabled: true,
      prevSlideMessage: 'Destacado anterior',
      nextSlideMessage: 'Destacado siguiente',
      firstSlideMessage: 'Este es el primer destacado',
      lastSlideMessage: 'Este es el último destacado',
      paginationBulletMessage: 'Ir al destacado {{index}}',
      slideLabelMessage: '{{index}} de {{slidesLength}}',
      containerMessage: 'Carrusel de productos destacados',
      itemRoleDescriptionMessage: 'diapositiva',
    },
  });
}
