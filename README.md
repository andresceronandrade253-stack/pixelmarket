# PixelMarket

Tienda en línea (B2C) de periféricos, audio, almacenamiento y componentes de cómputo para Colombia, con precios finales en COP.

Proyecto formativo SENA: Tecnólogo en Desarrollo Multimedia y Web, ficha 3336506.
Evidencia actual: **GA7-220501102-AA1-EV01** (Fases 1 y 2, con la interactividad base de la Fase 3).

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
├── index.html                  # Estructura semántica (CMP-01 … CMP-07)
├── assets/icons/logo.svg       # Isotipo vectorial
├── assets/img/*.svg            # Ilustraciones de producto (sustituibles por .webp)
├── css/
│   ├── variables.css           # Tokens de diseño
│   ├── reset.css               # Normalización + foco accesible + reduced motion
│   ├── layout.css              # Grid/Flex Mobile-First
│   └── components.css          # Botones, tarjetas, modal, drawer, footer
├── js/
│   ├── data/products.js        # Catálogo (10 productos)
│   ├── services/storageService.js  # localStorage + formato COP
│   ├── utils/dom.js            # crear() seguro y normalizar()
│   ├── components/catalogView.js   # Algoritmo 1
│   ├── components/modalView.js     # Vista rápida + ficha técnica
│   ├── components/cartDrawerView.js# Totales y render del carrito
│   └── app.js                  # Controlador + Algoritmo 2
└── docs/algoritmos.md          # Evidencia: componentes, herramienta, algoritmos y buenas prácticas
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
