/**
 * PixelMarket · SEO técnico en la codificación.
 * Publica los productos como datos estructurados schema.org (JSON-LD) para que
 * Google pueda mostrar precio, moneda y disponibilidad en los resultados
 * (resultados enriquecidos). Se genera a partir del mismo catálogo JSON.
 */
import { CATEGORIAS } from '../data/products.js';

const URL_SITIO = 'https://andresceronandrade253-stack.github.io/pixelmarket/';

/**
 * Inserta (o reemplaza) un <script type="application/ld+json"> con la lista de productos.
 * @param {Array} productos  catálogo recibido de api/productos.json
 */
export function publicarDatosEstructurados(productos) {
  const datos = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo PixelMarket',
    numberOfItems: productos.length,
    itemListElement: productos.map((p, indice) => ({
      '@type': 'ListItem',
      position: indice + 1,
      item: {
        '@type': 'Product',
        sku: p.id,
        name: p.nombre,
        description: p.resumen,
        category: CATEGORIAS[p.categoria],
        image: new URL(p.imagen, URL_SITIO).href,
        offers: {
          '@type': 'Offer',
          price: p.precio,
          priceCurrency: 'COP',
          availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: `${URL_SITIO}#catalogo`,
          seller: { '@id': `${URL_SITIO}#tienda` },
        },
      },
    })),
  };

  let script = document.getElementById('datos-estructurados-catalogo');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'datos-estructurados-catalogo';
    document.head.append(script);
  }
  script.textContent = JSON.stringify(datos);
}
