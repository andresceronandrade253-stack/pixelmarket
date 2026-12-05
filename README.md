# PixelMarket

Tienda en línea (B2C) de periféricos, audio, almacenamiento y componentes de cómputo para Colombia, con precios finales en COP.

Proyecto formativo SENA: Tecnólogo en Desarrollo Multimedia y Web, ficha 3336506.
Evidencias: **GA7-220501102-AA1-EV01** (componentes gráficos e interactivos), **GA7-220501102-AA1-EV02** (frameworks, servicios web, control de versiones y metodología ágil) y **GA7-220501102-AA1-EV03** (base de datos relacional y SEO: ver [database/README.md](database/README.md) y [docs/seo.md](docs/seo.md)).

**Sitio publicado:** https://andresceronandrade253-stack.github.io/pixelmarket/

## Herramientas y frameworks (EV02)

| Tipo | Herramienta | Cómo se integra |
| --- | --- | --- |
| Framework de componentes | [Swiper 11.2.10](https://swiperjs.com/) | CDN jsDelivr con SRI → carrusel "Destacados de la semana" (`js/components/carouselView.js`) |
| Librería de iconos | [Bootstrap Icons 1.13.2](https://icons.getbootstrap.com/) | CDN jsDelivr con SRI → clases `bi bi-*` en el HTML |
| Servicio web propio | `api/productos.json` | `fetch` en `js/services/apiService.js` |
| Servicio web externo | [API TRM — datos.gov.co](https://www.datos.gov.co/d/32sa-8pi3) | Consulta SoQL con `fetch`, caché en `sessionStorage` y tiempo límite de 6 s |
| Control de versiones | Git + GitHub | Ver [docs/control-de-versiones.md](docs/control-de-versiones.md) |
| Trabajo en equipo | GitHub Projects (Kanban) + Scrum | Ver [docs/metodologia-agil.md](docs/metodologia-agil.md) |

Las dos librerías se piden al CDN con la versión fija y un hash de integridad (`integrity="sha384-…"`). Si el CDN altera el archivo, el navegador lo bloquea. Si no hay conexión, el carrusel se muestra como una fila con desplazamiento horizontal.

## Cómo ejecutarlo

Los módulos ES6 requieren un servidor HTTP. Si abres `index.html` con doble clic (`file://`), el catálogo no carga.

**Opción A: VS Code + Live Server (recomendada)**

1. Abre la carpeta `pixelmarket` en Visual Studio Code.
2. Instala las extensiones recomendadas (VS Code las sugiere al abrir la carpeta).
3. Clic derecho sobre `index.html` → **Open with Live Server**.

**Opción B: Python**

```powershell
python -m http.server 5500
```

Después abre <http://localhost:5500>.

## Estructura

```text
pixelmarket/
├── index.html                  # Estructura semántica (CMP-01 … CMP-08) + CDN
├── api/productos.json          # Servicio web del catálogo (JSON)
├── CHANGELOG.md                # Historial de versiones
├── .github/                    # Plantillas de historias de usuario y pull requests
├── assets/icons/logo.svg       # Isotipo vectorial
├── assets/img/*.svg            # Ilustraciones de producto (sustituibles por .webp)
├── css/
│   ├── variables.css           # Tokens de diseño
│   ├── reset.css               # Normalización + foco accesible + reduced motion
│   ├── layout.css              # Grid/Flex Mobile-First
│   └── components.css          # Botones, tarjetas, modal, drawer, footer
├── js/
│   ├── data/products.js        # Categorías e iconos
│   ├── services/apiService.js  # fetch: catálogo JSON + TRM datos.gov.co
│   ├── services/storageService.js  # localStorage + formato COP/USD
│   ├── components/carouselView.js  # Carrusel con Swiper
│   ├── utils/dom.js            # crear() seguro y normalizar()
│   ├── components/catalogView.js   # Algoritmo 1
│   ├── components/modalView.js     # Vista rápida + ficha técnica
│   ├── components/cartDrawerView.js# Totales y render del carrito
│   └── app.js                  # Controlador + Algoritmo 2
└── docs/
    ├── algoritmos.md           # EV01: componentes, algoritmos y buenas prácticas
    ├── metodologia-agil.md     # EV02: Scrum, Kanban, backlog y sprints
    ├── control-de-versiones.md # EV02: Git, ramas, commits y GitHub
    ├── segmentos-reutilizables.md # EV02: inventario de código reutilizable
    ├── guion-sustentacion.md   # EV02: guion y tiempos de la sustentación
    └── informe-ev02.md         # EV02: informe paso a paso del desarrollo
```

## Funcionalidades

- Búsqueda en tiempo real que ignora tildes, por nombre y etiquetas.
- Filtro por categoría (`aria-pressed`) y orden por destacados o por precio.
- Tarjetas con stock y avisos de "Últimas unidades" y "Agotado".
- Vista rápida en `<dialog>` con ficha técnica y selector de cantidad limitado por stock.
- Carrito lateral con `+`/`−`/eliminar/vaciar, subtotal en tiempo real y persistencia (`pixelmarket_cart_v1`).
- Anuncios para lectores de pantalla y navegación completa por teclado.

## Prueba rápida con teclado

1. `Tab`: aparece "Saltar al contenido principal".
2. Recorre los filtros y actívalos con `Enter` o `Espacio`.
3. En una tarjeta, abre **Vista rápida** con `Enter`, ajusta la cantidad y cierra con `Escape`. El foco vuelve al botón de origen.
4. Abre el carrito y usa `+`/`−`. El foco se mantiene en el mismo botón.

## Próximas fases

- **Fase 4:** formulario de checkout con validación accesible y factura digital.
- **Fase 5:** auditoría Lighthouse (meta > 95) y despliegue en GitHub Pages o Vercel.
