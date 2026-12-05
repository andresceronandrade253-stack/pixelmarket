# Registro de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y [versionado semántico](https://semver.org/lang/es/).

## [1.2.0] — 2026-12-05 · GA7-AA1-EV03

### Agregado
- Base de datos relacional MySQL `pixelmarket_db`: 13 tablas en 3FN, 12 llaves foráneas, 10 índices y 3 vistas (`database/`).
- Datos iniciales generados desde `api/productos.json`, consultas de ejemplo y diagrama entidad-relación (`docs/img/diagrama-er.png`).
- SEO en el código: título y meta descripción optimizados, URL canónica, Open Graph y Twitter, JSON-LD `OnlineStore` + `WebSite`, JSON-LD `Product` dinámico (`js/services/seoService.js`), `sitemap.xml`, `robots.txt`, `site.webmanifest` y `preload` del catálogo.
- Documentación `docs/seo.md` y `database/README.md`.

## [1.1.1] — 2026-11-30 · GA7-AA1-EV02 (complemento)

### Agregado
- `docs/segmentos-reutilizables.md`: inventario de los 10 segmentos de programa reutilizables (acción 2 de la guía).
- Diapositiva "Segmentos reutilizables" en la sustentación y su fila en el guion.
- `docs/informe-ev02.md`: informe paso a paso del desarrollo de la evidencia.

## [1.1.0] — 2026-11-24 · GA7-AA1-EV02

### Agregado
- Framework **Swiper 11.2.10** por CDN (jsDelivr) con SRI: carrusel "Destacados de la semana" (CMP-08) con su módulo de accesibilidad en español.
- Framework **Bootstrap Icons 1.13.2** por CDN con SRI: iconos en filtros, credenciales del hero y pie de página.
- Servicio web propio `api/productos.json`, consumido con `fetch` (`js/services/apiService.js`).
- Consumo de la API abierta de **datos.gov.co** (TRM del día), con referencia en USD en la ficha técnica.
- Estados de carga, error y reintento del catálogo.
- Metodología ágil documentada (`docs/metodologia-agil.md`), flujo Git (`docs/control-de-versiones.md`) y plantillas de GitHub para historias y pull requests.

### Cambiado
- `js/data/products.js` ahora solo contiene categorías e iconos; los productos llegan por el servicio web.

## [1.0.0] — 2026-11-23 · GA7-AA1-EV01

### Agregado
- Estructura semántica, sistema de diseño y componentes CMP-01 a CMP-07.
- Algoritmos de filtrado, carrito y gestión de foco.
