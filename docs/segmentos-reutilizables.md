# PixelMarket — Segmentos de programa reutilizables

Evidencia **GA7-220501102-AA1-EV02**, acción: *"Identificar los segmentos de programa desarrollados que pueden ser reutilizados en la elaboración de elementos y componentes gráficos e interactivos similares en el producto multimedia (frameworks)"*.

PixelMarket tiene **10 segmentos propios** que se escribieron una sola vez y se reutilizan en varios componentes. Juntos forman un pequeño *framework* interno. A ellos se suman **2 frameworks externos** traídos del entorno web, para no programar lo que ya existe.

## 1. Segmentos propios (framework interno)

Conteo de usos hecho sobre el código de la versión 1.1.0.

| # | Segmento | Archivo | Qué resuelve | Dónde se reutiliza | Usos |
| --- | --- | --- | --- | --- | --- |
| 1 | `crear(etiqueta, atributos, hijos)` | `js/utils/dom.js` | Construye cualquier elemento HTML de forma segura, sin `innerHTML` (evita XSS) | Tarjetas, carrusel, modal, carrito, estados vacío y de error | 66 llamadas en 5 módulos |
| 2 | `normalizar(texto)` | `js/utils/dom.js` | Pasa a minúsculas, quita tildes y espacios extremos | Búsqueda por nombre y por etiquetas | 3 |
| 3 | `obtenerJSON(url)` | `js/services/apiService.js` | Petición `fetch` con tiempo límite, validación HTTP y sin caché vieja | Catálogo (`api/productos.json`) y TRM (datos.gov.co) | 2 servicios web |
| 4 | `formatearCOP(valor)` | `js/services/storageService.js` | Formato de pesos colombianos: `$ 289.900` | Tarjetas, carrusel, modal, carrito, anuncios | 8 llamadas en 5 módulos |
| 5 | `formatearUSD(valorCOP, trm)` | `js/services/storageService.js` | Convierte a dólares con la TRM | Ficha técnica; listo para el carrito y el checkout | 1 (preparado para más) |
| 6 | `cargarCarrito()` / `guardarCarrito()` | `js/services/storageService.js` | Persistencia en `localStorage` con manejo de errores | Carrito; mismo patrón para favoritos o historial | 2 |
| 7 | Gestión del foco en diálogos (`showModal` + devolver el foco) | `js/components/modalView.js`, `cartDrawerView.js` | Abrir con `<dialog>`, cerrar con Escape y devolver el foco al botón de origen | Modal de vista rápida y panel del carrito; servirá para el checkout (Fase 4) | 2 componentes |
| 8 | `crearTarjeta(producto)` | `js/components/catalogView.js` | Plantilla única de la tarjeta de producto | Los 10 productos del catálogo | 10 tarjetas |
| 9 | `debounce(fn, espera)` | `js/app.js` | Espera a que el usuario deje de escribir antes de ejecutar | Búsqueda en tiempo real; útil para cualquier campo de texto | 1 (genérico) |
| 10 | `anunciar(texto)` + `mostrarToast(texto)` | `js/app.js` | Mensaje para lectores de pantalla (`aria-live`) y aviso visual | Carrito, stock, pedido simulado | 4 + 4 |

### Segmentos de estilo (CSS)

| Segmento | Archivo | Reutilización |
| --- | --- | --- |
| **43 tokens de diseño** (`--color-primary`, `--space-4`, `--radius-md`, …) | `css/variables.css` | Todos los componentes toman de aquí el color, el espaciado y la forma. Cambiar un token cambia todo el sitio |
| Botones `.btn` + variantes `--primary`, `--secondary`, `--ghost`, `--link` | `css/components.css` | Hero, tarjetas, modal, carrito, estados vacío y de error |
| Selector de cantidad `.qty` | `css/components.css` | El mismo control en el modal y en el carrito |
| Etiqueta `.tag` | `css/components.css` | Categoría en tarjetas, carrusel y modal |
| `:focus-visible` y `.visually-hidden` | `css/reset.css` | Accesibilidad en todos los controles |

## 2. Frameworks externos (solicitados al entorno web)

| Framework | Versión | Reemplaza | Dónde se integra |
| --- | --- | --- | --- |
| Swiper | 11.2.10 | Programar desde cero un carrusel táctil, la paginación y la accesibilidad | `js/components/carouselView.js` (CMP-08) |
| Bootstrap Icons | 1.13.2 | Dibujar cada icono en SVG | Filtros, credenciales del hero y pie de página |

## 3. Ejemplo de reutilización

El mismo segmento `crear()` construye cosas muy distintas sin repetir código:

```javascript
// Tarjeta del catálogo (catalogView.js)
crear('article', { class: 'card', 'aria-labelledby': idTitulo }, [ /* … */ ]);

// Diapositiva del carrusel (carouselView.js)
crear('div', { class: 'swiper-slide' }, [ crear('article', { class: 'promo' }, [ /* … */ ]) ]);

// Mensaje de error con botón Reintentar (app.js)
crear('div', { class: 'empty-state', role: 'alert' }, [
  crear('h3', { text: 'No pudimos cargar el catálogo' }),
  crear('button', { type: 'button', class: 'btn btn--primary', 'data-accion': 'reintentar', text: 'Reintentar' }),
]);
```

## 4. Cómo reutilizarlos en las próximas fases

- **Checkout (Fase 4):** el formulario se abre con la misma gestión del foco del modal, muestra totales con `formatearCOP()` / `formatearUSD()` y confirma el pedido con `anunciar()`.
- **Base de datos (EV03):** solo cambia la URL que recibe `obtenerJSON()`. Las vistas no se tocan.
- **Migración a React/Vite:** cada segmento ya es una función pura o un módulo ES6, así que se importa tal cual.
