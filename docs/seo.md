# PixelMarket — Técnicas de optimización para buscadores (SEO) · EV03

PixelMarket aplica **13 técnicas SEO dentro del código** y **4 en la base de datos**. Se agrupan en tres frentes: SEO en la página (*on-page*), SEO técnico y SEO de contenido y rendimiento.

## 1. Técnicas aplicadas en la codificación

| # | Técnica | Implementación | Archivo |
| --- | --- | --- | --- |
| 1 | Título optimizado | 46 caracteres (máx. 60) con las palabras clave "tienda", "tecnología" y "Colombia" | `index.html` |
| 2 | Meta descripción | 141 caracteres (máx. 160) con categorías, precio en COP, garantía y envío | `index.html` |
| 3 | URL canónica | `<link rel="canonical">` evita contenido duplicado | `index.html` |
| 4 | Indicaciones a robots | `<meta name="robots" content="index, follow">` + `robots.txt` (activo al usar dominio propio; en GitHub Pages el sitemap se envía por Search Console) | `index.html`, `robots.txt` |
| 5 | Mapa del sitio | `sitemap.xml` con fecha de modificación e imagen | `sitemap.xml` |
| 6 | Datos estructurados de la tienda | JSON-LD schema.org `OnlineStore` + `WebSite` | `index.html` |
| 7 | Datos estructurados de productos | JSON-LD `ItemList` con 10 `Product` (precio, COP, disponibilidad), generado desde el catálogo | `js/services/seoService.js` |
| 8 | Open Graph y Twitter/X | Título, descripción e imagen de 1200 × 630 para compartir en redes sociales y WhatsApp | `index.html`, `assets/og/` |
| 9 | Idioma y región | `lang="es-CO"`, `og:locale es_CO`, `inLanguage` | `index.html` |
| 10 | HTML semántico | Un solo `<h1>`, jerarquía h2 → h3, `header`, `nav`, `main`, `article`, `footer` | `index.html`, vistas JS |
| 11 | Texto alternativo | Todas las imágenes tienen `alt` descriptivo (0 imágenes sin `alt`) | `api/productos.json`, vistas JS |
| 12 | Rendimiento (Core Web Vitals) | `preload` del catálogo, `preconnect` a CDN y API, `loading="lazy"`, `width`/`height` en imágenes (sin saltos de diseño), SVG livianos | `index.html`, `catalogView.js` |
| 13 | Diseño adaptable y manifiesto | *Mobile-first*, `viewport`, `theme-color` y `site.webmanifest` (Google indexa primero la versión móvil) | `css/`, `site.webmanifest` |

## 2. Técnicas apoyadas en la base de datos

| Campo | Tabla | Uso SEO |
| --- | --- | --- |
| `slug` (único) | `productos`, `categorias` | URL amigable: `/producto/teclado-mecanico-tkl-switch-red` |
| `meta_titulo` (≤ 60) y `meta_descripcion` (≤ 160) | `productos`, `categorias` | `<title>` y `<meta description>` propios de cada página |
| `texto_alternativo` | `imagenes_producto` | Atributo `alt` de cada imagen (SEO de imágenes y accesibilidad) |
| `fecha_actualizacion` | `productos` | `<lastmod>` del sitemap, a través de la vista `v_sitemap` |

Las etiquetas (`etiquetas` ↔ `producto_etiqueta`) sirven como **palabras clave** internas y alimentan la búsqueda de la tienda.

## 3. Estrategia de contenido y próximos pasos

- **Palabras clave objetivo:** "tienda de tecnología Colombia", "teclado mecánico precio Colombia", "SSD NVMe 1 TB precio", "audífonos con cancelación de ruido".
- **Páginas por producto y por categoría**, cuando exista el *backend*: cada una con su `slug`, título y descripción tomados de la base de datos.
- **Fotografías reales en WebP** con nombre de archivo descriptivo (`teclado-mecanico-tkl.webp`).
- **Google Search Console:** enviar el sitemap y revisar la cobertura y los resultados enriquecidos.
- **Medición:** auditoría Lighthouse (meta > 95 en SEO) en la Fase 5.
