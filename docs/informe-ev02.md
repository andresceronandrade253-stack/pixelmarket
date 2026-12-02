# Informe paso a paso — GA7-220501102-AA1-EV02

**Sustentación de las metodologías ágiles y herramientas de programación del proyecto PixelMarket**

- **Aprendiz:** Raúl Andrés Cerón Andrade · Tecnólogo en Desarrollo Multimedia y Web · Ficha 3336506
- **Instructora:** Eliana Ospina Pérez
- **Periodo de trabajo:** 24 al 30 de noviembre de 2026 (Sprint 2)
- **Versión del producto:** PixelMarket v1.1.1

Las 9 acciones que pide la Guía 7 para esta evidencia están desarrolladas en el proyecto. Este informe explica cómo se hizo cada una, en el orden de la guía, y dónde se puede verificar.

---

## Paso 0. Análisis de la guía y del instrumento

1. Se leyeron la **Guía de aprendizaje 7** (sección 3.2.1) y el instrumento **IE-GA7-220501102-AA1-EV02**.
2. Se separaron las tres evidencias de la actividad GA7-220501102-AA1: EV01 (codificación, ya entregada), **EV02 (esta)** y EV03 (infografía en Word).
3. Se cruzaron las 9 acciones de la guía con los 5 indicadores de la lista de chequeo, cada uno de 20 %.
4. Se definió el formato de entrega: la guía pide una **herramienta de comunicación online**. Se preparó una sustentación oral con presentación y demostración en vivo.

## Paso 1. Repasar el componente "Codificación de los elementos del proyecto multimedia"

Se repasaron los conceptos que la guía define en su glosario y que se aplican aquí:

- **Framework:** estructura previa que se aprovecha para desarrollar.
- **Metodologías ágiles:** desarrollo adaptativo e iterativo.
- **Servicio web:** intercambio de solicitudes y respuestas entre cliente y servidor.

## Paso 2. Identificar los segmentos de programa reutilizables

1. Se recorrió el código de PixelMarket v1.0 buscando las funciones y los estilos que se usan en más de un componente.
2. Se contó cuántas veces se usa cada uno con una búsqueda en el código.
3. Resultado: **10 segmentos propios** que funcionan como un framework interno. Los principales:
   - `crear()`: 66 usos en 5 módulos.
   - `formatearCOP()`: 8 usos.
   - `obtenerJSON()`: 2 servicios web.
   - Gestión del foco en diálogos: modal y carrito.
   - Plantilla de tarjeta: 10 productos.
   - 43 tokens de diseño en CSS.
4. Se decidió que lo que **no** valía la pena programar (el carrusel táctil y la iconografía) se tomaría de frameworks externos.

**Verificación:** [segmentos-reutilizables.md](segmentos-reutilizables.md) y la diapositiva 3 de la sustentación.

## Paso 3. Solicitar en el entorno web los frameworks (indicador 1 · 20 %)

1. Se buscaron las versiones estables en el registro de jsDelivr: **Swiper 11.2.10** y **Bootstrap Icons 1.13.2**.
2. Se descargó cada archivo y se calculó su hash **SHA-384** (Subresource Integrity).
3. Se agregaron al `<head>` de `index.html` con versión fija, `integrity` y `crossorigin="anonymous"`, más un `preconnect` al CDN.

```html
<script defer src="https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.js"
        integrity="sha384-2UI1PfnXFjVMQ7/ZDEF70CR943oH3v6uZrFQGGqJYlvhh4g6z6uVktxYbOlAczav"
        crossorigin="anonymous"></script>
```

**Verificación:** `index.html` (líneas del `<head>`).

## Paso 4. Integrar los frameworks en el producto (indicador 2 · 20 %)

1. **Swiper:** se creó el módulo `js/components/carouselView.js` y el componente **CMP-08 "Destacados de la semana"**:
   - Toma los productos destacados del catálogo.
   - Se maneja con teclado, flechas y paginación.
   - Tiene los mensajes de accesibilidad traducidos al español.
   - Respeta la preferencia de movimiento reducido.
2. **Bootstrap Icons:** se agregaron iconos con `aria-hidden="true"` en los filtros por categoría, en las credenciales del hero y en el pie de página.
3. **Plan B:** si el CDN no carga, el carrusel se muestra como una fila con desplazamiento horizontal y la tienda sigue funcionando.
4. **Pruebas en el navegador:**
   - Swiper se inicializó (`swiper: function`) con sus 4 diapositivas.
   - La fuente de los iconos cargó (`bootstrap-icons`).
   - El modal se abre desde el carrusel y, al cerrarlo, el foco vuelve al botón de origen.
   - La consola no mostró errores.

**Verificación:** sección "Destacados de la semana" de la tienda y `js/components/carouselView.js`.

## Paso 5. Servicios web para el intercambio de datos (criterio de evaluación)

1. **Servicio propio:**
   - El catálogo se pasó de código JavaScript a **`api/productos.json`**.
   - Se consume con `fetch` desde `js/services/apiService.js`.
   - La petición tiene tiempo límite de 6 s (`AbortController`), validación del código HTTP y revalidación de caché.
2. **Servicio externo:** se consume la **API de datos abiertos del Gobierno (datos.gov.co, TRM)** con una consulta SoQL:
   - Se pide la TRM vigente a la fecha de hoy en Colombia.
   - El valor se guarda en `sessionStorage`.
   - Se muestra "Dólar hoy" en el hero y el precio de referencia en USD en la ficha técnica.
3. **Manejo de errores:**
   - Si el catálogo falla, aparece un mensaje con el botón "Reintentar".
   - Si la TRM falla, ese bloque se oculta.
4. **Pruebas:**
   - Se mostró la TRM de $ 3.505,92 del 24 de noviembre de 2026.
   - Se simuló la caída del servicio renombrando el JSON: apareció el mensaje de error y "Reintentar" recuperó el catálogo.

**Verificación:** `api/productos.json`, `js/services/apiService.js` y la pestaña Red (Network) de DevTools.

## Paso 6. Implementar la herramienta de repositorios y el control de versiones (indicador 3 · 20 %)

1. Se instaló **Git 2.56.1** con `winget`.
2. Se creó el repositorio y se armó un historial por versiones:
   - **`v1.0.0`**: estado de la EV01 (23 de noviembre de 2026).
   - Rama **`feature/ev02-frameworks-servicios`** con commits en formato **Conventional Commits**, por ejemplo `feat(frameworks): …`, `feat(trm): …` y `docs(agil): …`.
   - Fusión a `main` y etiqueta **`v1.1.0`**.
   - Complemento en una rama nueva, fusionado como **`v1.1.1`**.
3. Se documentó el flujo de trabajo: estrategia de ramas, convención de commits, etiquetas y cómo subir a GitHub.
4. Se agregaron plantillas de GitHub para historias de usuario y pull requests.

**Verificación:** `git log --oneline --graph --all` en la carpeta del proyecto, [control-de-versiones.md](control-de-versiones.md) y la carpeta `.github/`.

## Paso 7. Seleccionar e implementar la herramienta de trabajo en equipo (indicador 4 · 20 %)

1. Se eligió **Scrum + Kanban**, con el tablero en **GitHub Projects**, en el mismo repositorio del código. Trello sirve como alternativa.
2. **Roles:** la instructora como Product Owner y el aprendiz como Scrum Master y equipo de desarrollo.
3. **Eventos adaptados:** Planning de 30 min, Daily de 10 min, Review de 30 min y Retrospectiva de 15 min.
4. **Product Backlog** de 14 historias de usuario, estimadas en puntos Fibonacci.
5. **Cuatro sprints** de dos semanas, uno por evidencia.
6. **Tablero** de 5 columnas con límite WIP de 2 y una **Definición de Hecho**.

7. Se implementó el tablero en **GitHub Projects** con GitHub CLI:
   - 14 historias y 1 tarea como *issues*, con etiquetas de sprint.
   - Las columnas Backlog, Por hacer, En progreso, En revisión y Hecho.
   - Los campos Sprint y Puntos.
   - Las historias terminadas, cerradas.

**Verificación:** [tablero](https://github.com/users/andresceronandrade253-stack/projects/1), *issues* del repositorio, [metodologia-agil.md](metodologia-agil.md) y `.github/ISSUE_TEMPLATE/historia-de-usuario.md`.

## Paso 8. Socializar las metodologías y herramientas (indicador 5 · 20 %)

1. Se elaboró una **presentación de 12 diapositivas**, una por acción o indicador, con el guion completo en las notas del orador.
2. Se revisó en una vista previa local que todas las diapositivas cupieran dentro de los márgenes.
3. Se escribió un **guion con tiempos** (8 a 9 minutos), momentos de demostración en vivo y respuestas a posibles preguntas.
4. Se explicó cuánto tiempo ahorra cada herramienta:
   - Aproximadamente 300 líneas de carrusel que no hubo que escribir (estimación).
   - Más de 2.000 iconos disponibles.
   - Cero líneas de código que tocar para cambiar un precio.

**Verificación:** presentación "Sustentación EV02 — PixelMarket" y [guion-sustentacion.md](guion-sustentacion.md).

---

## Resumen frente a la lista de chequeo

| Indicador | Cumple | Evidencia |
| --- | --- | --- |
| Solicitó al entorno web los frameworks | Sí | `index.html`: CDN con versión fija y SRI |
| Integró los frameworks en el producto | Sí | Carrusel CMP-08 e iconos |
| Incorporó el control de versiones | Sí | Git v1.0.0 → v1.1.0 → v1.1.1, publicado en [GitHub](https://github.com/andresceronandrade253-stack/pixelmarket) |
| Implementó una herramienta de trabajo en equipo | Sí | [Tablero en GitHub Projects](https://github.com/users/andresceronandrade253-stack/projects/1) con 15 tarjetas en 5 columnas |
| Socializó metodologías y herramientas | Listo para presentar | Presentación de 12 diapositivas y guion |

## Backup en la nube

El repositorio se publicó el 30 de noviembre de 2026 en <https://github.com/andresceronandrade253-stack/pixelmarket>, con 3 ramas (`main`, `feature/ev02-frameworks-servicios`, `docs/ev02-segmentos-reutilizables`) y 3 etiquetas (`v1.0.0`, `v1.1.0`, `v1.1.1`). La última diapositiva de la sustentación enlaza a él.

## Pendientes del aprendiz (requieren su cuenta o su presencia)

1. Confirmar con la instructora si la sustentación es en vivo o grabada, y hacerla.
