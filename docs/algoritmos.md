# PixelMarket — Evidencia GA7-220501102-AA1-EV01

**Codificación de los elementos y componentes gráficos e interactivos necesarios para la elaboración del producto multimedia**

- **Aprendiz:** Raúl Andrés Cerón Andrade
- **Programa:** Tecnólogo en Desarrollo Multimedia y Web, ficha 3336506 (SENA)
- **Resultado de aprendizaje:** 220501102-02. Codificar los elementos del proyecto con herramientas de desarrollo y maquetación, según estándares de usabilidad y accesibilidad.

Este documento sigue la lista de verificación del instrumento de evaluación. Cada indicador vale el 25 %.

---

## 1. Elementos y componentes gráficos identificados (indicador 1)

| Código | Componente | Archivo(s) donde se codifica | Estándares aplicados |
| :-- | :-- | :-- | :-- |
| CMP-01 | Encabezado, isotipo SVG, navegación, búsqueda y botón del carrito | `index.html` (`<header>`), `css/layout.css`, `css/components.css`, `js/app.js` | `<header>`, `<nav aria-label>`, `role="search"`, `<label for>` vinculado, `aria-haspopup="dialog"`, enlace "Saltar al contenido" |
| CMP-02 | Hero banner promocional con CTA y credenciales de garantía | `index.html` (`.hero`) | Un único `<h1>`, contraste ≥ 4.5:1, `:focus-visible` ámbar de 3 px |
| CMP-03 | Filtros por categoría y ordenamiento | `index.html` (`#filtros-categoria`, `#orden-catalogo`), `js/components/catalogView.js` | `aria-pressed`, `role="group"`, `#estado-catalogo` con `role="status" aria-live="polite"` |
| CMP-04 | Tarjeta de producto | `js/components/catalogView.js` → `crearTarjeta()` | `<article aria-labelledby>`, `alt` descriptivo, `aria-label` con el nombre del producto, áreas táctiles ≥ 44 px |
| CMP-05 | Modal de vista rápida y ficha técnica | `js/components/modalView.js` | `<dialog>` + `showModal()` (modal accesible nativo), cierre con `Escape`, foco atrapado y devuelto al botón de origen |
| CMP-06 | Panel lateral del carrito | `js/components/cartDrawerView.js`, `js/app.js` | Persistencia en `localStorage`, controles `+`/`−` con `aria-label`, región `aria-live` que anuncia cambios y subtotal |
| CMP-07 | Pie de página institucional y sello ambiental | `index.html` (`<footer>`) | Secciones con `aria-labelledby`, listas semánticas, enlaces descriptivos |

Recursos gráficos: isotipo y 8 ilustraciones de producto en **SVG** (`assets/`). Son vectoriales, pesan menos de 2 KB cada una y escalan sin perder calidad. Esto cumple el criterio de sostenibilidad digital del proyecto. Cuando haya fotografías reales, se reemplazan por `.webp` cambiando solo el campo `imagen` en `js/data/products.js`.

---

## 2. Herramienta de programación seleccionada (indicador 2)

| Aspecto | Selección | Justificación |
| :-- | :-- | :-- |
| Editor / IDE | **Visual Studio Code** | Gratuito y multiplataforma. Tiene depuración integrada y extensiones para accesibilidad (axe Linter), formato (Prettier) y servidor local (Live Server). Las recomendaciones están en `.vscode/extensions.json`. |
| Lenguajes | **HTML5 + CSS3 + JavaScript ES6+ (módulos)** | Estándares nativos del navegador, sin compilación ni dependencias pesadas. La carga es mínima y el resultado está alineado con la rúbrica. |
| Servidor local | **Live Server** (puerto 5500) | Los módulos ES6 (`type="module"`) requieren HTTP; no funcionan abriendo el archivo con `file://`. |
| Control de versiones | **Git** | Historial de cambios por fase. Incluye `.gitignore`. |
| Convenciones | **`.editorconfig`** | UTF-8, LF y 2 espacios en cualquier editor. |
| Validación | DevTools → Lighthouse, axe DevTools, validador W3C | Auditoría de accesibilidad, rendimiento y semántica. |

---

## 3. Algoritmos de los componentes interactivos (indicador 3)

### 3.1 Algoritmo 1 — Filtrado multicriterio y búsqueda en tiempo real (CMP-01, CMP-03, CMP-04)

```text
ALGORITMO FiltrarYRenderizarCatalogo
ENTRADA: listaProductos (Arreglo), categoriaActiva (Texto), terminoBusqueda (Texto), criterioOrden (Texto)
SALIDA: Actualización del DOM en #grid-productos y notificación accesible en #estado-catalogo

INICIO
    1. LIMPIAR terminoBusqueda: minúsculas, sin espacios al inicio y final y sin tildes.
    2. resultado = listaProductos.FILTRAR(producto =>
           (categoriaActiva == "todos" O producto.categoria == categoriaActiva)
           Y
           (terminoBusqueda == "" O producto.nombre.normalizado().incluye(terminoBusqueda)
                                 O ALGUNA etiqueta EN producto.etiquetas incluye(terminoBusqueda)))
    3. SI criterioOrden == "precio-asc"  ENTONCES ORDENAR resultado por precio ascendente
       SINO SI criterioOrden == "precio-desc" ENTONCES ORDENAR resultado por precio descendente
       SINO ORDENAR resultado poniendo primero los productos destacados (orden estable)
       FIN SI
    4. VACIAR #grid-productos.
    5. SI longitud(resultado) == 0 ENTONCES
           INSERTAR estado vacío con botón "Restablecer filtros".
           #estado-catalogo = "No se encontraron productos disponibles."
       SINO
           PARA CADA producto EN resultado HACER
               CONSTRUIR <article> con imagen, alt, categoría, título, precio COP, stock y botones.
               ADJUNTAR a #grid-productos.
           FIN PARA
           #estado-catalogo = "Mostrando " + longitud(resultado) + " productos."
       FIN SI
FIN
```

Diagrama de flujo:

```mermaid
flowchart TD
  A([Evento: escribir / filtro / orden]) --> B[Normalizar término]
  B --> C{¿Coincide categoría<br/>Y término?}
  C -->|Sí| D[Agregar a resultado]
  C -->|No| E[Descartar]
  D --> F{Criterio de orden}
  E --> F
  F -->|precio-asc| G[Ordenar ↑]
  F -->|precio-desc| H[Ordenar ↓]
  F -->|destacados| I[Destacados primero]
  G --> J[Vaciar #grid-productos]
  H --> J
  I --> J
  J --> K{¿resultado vacío?}
  K -->|Sí| L[Estado vacío + 'Restablecer filtros'<br/>aria-live: 'No se encontraron…']
  K -->|No| M[Crear un article por producto<br/>aria-live: 'Mostrando N productos.']
```

**Refinamientos respecto a la versión del documento maestro:**

- La búsqueda ignora las tildes: "audifonos" encuentra "Audífonos".
- Las etiquetas aceptan coincidencia parcial: "nvm" encuentra "nvme".
- El orden "Destacados" está definido de forma explícita: los destacados van primero.
- La búsqueda se ejecuta 200 ms después de la última tecla (*debounce*). Así no se repinta el catálogo en cada pulsación y el lector de pantalla no anuncia resultados intermedios.

**Código:** `js/components/catalogView.js` → `filtrarCatalogo()` (pasos 1–3, función pura) y `renderizarCatalogo()` (pasos 4–5). La orquestación está en `js/app.js` → `filtrarYRenderizarCatalogo()`.

### 3.2 Algoritmo 2 — Gestión transaccional del carrito (CMP-05, CMP-06)

```text
ALGORITMO GestionarCarrito(accion, productoId, cantidadDelta = 1)
ENTRADA: accion ("AGREGAR" | "ACTUALIZAR" | "ELIMINAR" | "VACIAR"), productoId (Texto), cantidadDelta (Entero)
SALIDA: Carrito actualizado, persistido en localStorage y reflejado en la interfaz

INICIO
    1. SEGÚN accion HACER
       CASO "AGREGAR":
           SI producto.stock == 0 ENTONCES mensaje = "Producto agotado." ; SALIR DEL CASO
           BUSCAR item en carrito donde item.id == productoId.
           SI item EXISTE ENTONCES
               SI item.cantidad + cantidadDelta <= producto.stock ENTONCES
                   item.cantidad = item.cantidad + cantidadDelta
               SINO
                   mensaje = "Stock máximo alcanzado"
               FIN SI
           SINO
               AGREGAR { id, nombre, precio, cantidad: MIN(cantidadDelta, producto.stock) } a carrito.
           FIN SI
       CASO "ACTUALIZAR":
           nuevaCantidad = item.cantidad + cantidadDelta
           SI nuevaCantidad <= 0 ENTONCES ELIMINAR item
           SINO SI nuevaCantidad <= producto.stock ENTONCES item.cantidad = nuevaCantidad
           SINO mensaje = "Stock máximo alcanzado"
           FIN SI
       CASO "ELIMINAR":
           carrito = carrito.FILTRAR(item.id != productoId)
       CASO "VACIAR":
           carrito = []
    FIN SEGÚN
    2. GUARDAR JSON(carrito) en localStorage["pixelmarket_cart_v1"].
    3. totalItems = Σ item.cantidad ;  subtotal = Σ item.precio × item.cantidad
    4. RENDERIZAR #items-carrito, #contador-carrito y #subtotal-carrito.
       ACTUALIZAR la disponibilidad de los botones "Agregar" del catálogo.
    5. ANUNCIAR mensaje + subtotal en la región aria-live (#anuncios).
FIN
```

```mermaid
flowchart TD
  A([Acción del usuario]) --> B{accion}
  B -->|AGREGAR| C{¿Existe en carrito?}
  C -->|Sí| C1{cantidad + delta ≤ stock?}
  C1 -->|Sí| C2[Sumar delta]
  C1 -->|No| C3[Mensaje: stock máximo]
  C -->|No| C4[Insertar ítem]
  B -->|ACTUALIZAR| D{nueva ≤ 0?}
  D -->|Sí| D1[Eliminar ítem]
  D -->|No| D2{nueva ≤ stock?}
  D2 -->|Sí| D3[Asignar nueva]
  D2 -->|No| C3
  B -->|ELIMINAR| E[Filtrar ítem]
  B -->|VACIAR| F[carrito = vacío]
  C2 & C3 & C4 & D1 & D3 & E & F --> G[Guardar en localStorage]
  G --> H[Calcular totalItems y subtotal]
  H --> I[Renderizar drawer, insignia y subtotal]
  I --> J[Anunciar en aria-live]
```

**Refinamientos respecto a la versión del documento maestro:**

- `AGREGAR` acepta `cantidadDelta`, de modo que el selector de cantidad del modal agrega N unidades en una sola operación.
- Si se intenta superar el stock, se avisa al usuario en lugar de ignorar el clic en silencio (ISO 9241-110: retroalimentación).
- Al cargar la página, el carrito guardado se **valida contra el catálogo**: se descartan ids inexistentes y se ajustan el precio vigente y la cantidad máxima según el stock.

**Código:** `js/app.js` → `gestionarCarrito()` (pasos 1, 2 y 5), `js/components/cartDrawerView.js` → `calcularTotales()` y `renderizarCarrito()` (pasos 3 y 4) y `js/services/storageService.js` → `guardarCarrito()`.

### 3.3 Algoritmo 3 — Gestión del foco en diálogos (CMP-05, CMP-06)

```text
ALGORITMO GestionarFocoDialogo(dialogo, disparador)
INICIO
    1. GUARDAR disparador = elemento que tenía el foco.
    2. ABRIR dialogo con showModal()  → el resto de la página queda inerte.
    3. MOVER foco a la acción principal (o al botón Cerrar si no hay acción disponible).
    4. AL presionar Escape, hacer clic en ✕ o hacer clic en el fondo → cerrar dialogo.
    5. AL cerrar → devolver el foco a disparador.
FIN
```

**Código:** `js/components/modalView.js` y `js/components/cartDrawerView.js`. Además, tras pulsar `+`/`−` en el carrito, `restaurarFoco()` deja el foco en el mismo control aunque la lista se vuelva a pintar.

---

## 4. Codificación y buenas prácticas (indicador 4)

| Práctica | Dónde se evidencia |
| :-- | :-- |
| **Separación de responsabilidades** (datos / servicios / vistas / controlador) | Carpetas `js/data`, `js/services`, `js/components` y `js/app.js` |
| **Módulos ES6** con `import`/`export`, sin variables globales | Todos los `.js` |
| **Funciones puras y testeables** | `filtrarCatalogo()`, `calcularTotales()`, `normalizar()` |
| **Sin `innerHTML` con datos**: los nodos se crean con `createElement` (prevención de XSS) | `js/utils/dom.js` → `crear()` |
| **Delegación de eventos**: un solo *listener* por contenedor | `#grid-productos` y `#items-carrito` en `app.js` |
| **Tokens de diseño** en variables CSS | `css/variables.css` |
| **Mobile-First** con Grid y Flexbox | `css/layout.css` |
| **Tolerancia a fallos**: `try/catch` en `localStorage` y confirmación antes de vaciar el carrito | `storageService.js`, `app.js` |
| **Rendimiento**: `loading="lazy"`, `width/height` en imágenes (sin saltos de diseño), SVG livianos y *debounce* | `catalogView.js`, `assets/` |
| **Comentarios JSDoc** en cada función pública | Todos los `.js` |

### Lista de comprobación de accesibilidad (WCAG 2.1 AA)

- [x] 1.1.1 Texto alternativo en todas las imágenes de producto; las imágenes decorativas llevan `alt=""`.
- [x] 1.3.1 Estructura semántica: `header`, `nav`, `main`, `section`, `article`, `footer`, `dl`.
- [x] 1.4.3 Contraste: texto `#0F172A` 17.8:1, secundario `#475569` 7.6:1, primario `#0F4C81` 8.6:1. El acento `#0D9488` (3.7:1) se usa solo en superficies grandes o decorativas; para texto pequeño se usa `#0F766E` (5.5:1).
- [x] 2.1.1 Todo funciona con teclado (`Tab`, `Enter`, `Espacio`, `Escape`).
- [x] 2.4.1 Enlace "Saltar al contenido principal".
- [x] 2.4.3 Orden de foco lógico; el foco vuelve al disparador al cerrar los diálogos.
- [x] 2.4.7 Foco visible: contorno ámbar `#F59E0B` de 3 px con `outline-offset: 2px`.
- [x] 2.5.5 Áreas táctiles de 44 × 44 px como mínimo.
- [x] 2.3.3 Se respeta `prefers-reduced-motion`.
- [x] 4.1.3 Mensajes de estado con `role="status"` / `aria-live="polite"`.
