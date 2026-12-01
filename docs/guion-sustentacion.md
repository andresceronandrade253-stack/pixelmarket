# Guion de sustentación — GA7-220501102-AA1-EV02

**Duración objetivo:** 8 a 9 minutos. **Formato:** videollamada (Meet o Teams) o video grabado con cámara y pantalla (Loom, OBS u otra herramienta).

**Antes de empezar:**
- Abre la tienda en Live Server.
- Abre GitHub en dos pestañas: el historial de commits y el tablero de GitHub Projects.
- Abre las diapositivas en modo presentación.

| Diapositiva | Tiempo | Qué decir | Qué mostrar |
| --- | --- | --- | --- |
| 1. Portada | 0:30 | Saludo, nombre, ficha, evidencia y de qué trata PixelMarket. | Diapositiva |
| 2. Ruta | 0:40 | Los 5 indicadores (20 % cada uno) y dónde se ve cada uno. | Diapositiva |
| 3. Segmentos reutilizables | 0:50 | Diez segmentos propios escritos una vez y usados en varios componentes: `crear()` 66 usos, `obtenerJSON()`, `formatearCOP()`, foco en diálogos, plantilla de tarjeta y 43 tokens CSS. | `docs/segmentos-reutilizables.md` o `js/utils/dom.js` en VS Code |
| 4. Frameworks solicitados | 0:50 | Swiper y Bootstrap Icons por CDN, con versión fija y SRI (hash SHA-384). | `index.html` en VS Code, líneas del `<head>` |
| 5. Frameworks integrados | 1:00 | Carrusel CMP-08 con accesibilidad en español, iconos con `aria-hidden` y el plan B sin CDN. | **Demo:** recorrer el carrusel con mouse y con las flechas del teclado |
| 6. Servicios web | 1:00 | `api/productos.json` y la API de la TRM de datos.gov.co, con tiempo límite y manejo de errores. | **Demo:** DevTools → pestaña Red (Network): las dos peticiones JSON. Abrir una ficha técnica y mostrar el precio en USD |
| 7. Git | 0:50 | Ramas por historia, Conventional Commits, pull request, etiquetas v1.0.0 y v1.1.0. | GitHub: historial de commits y etiquetas |
| 8. Scrum | 0:40 | Roles y eventos adaptados, y por qué Scrum + Kanban. | Diapositiva |
| 9. Kanban | 0:40 | Cinco columnas, plantilla de historia de usuario y límite WIP de 2. | GitHub Projects: el tablero real |
| 10. Sprints | 0:30 | Cuatro sprints, puntos de historia y Definición de Hecho. | Diapositiva |
| 11. Cómo se agilizó | 0:40 | Reutilizar en lugar de reprogramar: Swiper, iconos, JSON, Git y Live Server. | Diapositiva |
| 12. Cierre | 0:30 | Tres conclusiones, enlace al repositorio y preguntas. | Diapositiva |

El texto completo de cada diapositiva está en las **notas del orador** de la presentación.

## Preguntas que pueden hacer y cómo responder

- **¿Por qué CDN y no npm?** El proyecto no tiene paso de compilación. El CDN con versión fija y SRI es seguro y no necesita instalar nada. La estructura de módulos ya está lista para pasar a Vite.
- **¿Qué pasa si se cae el CDN o la API?** El carrusel se muestra como una fila desplazable. Si la TRM falla, se oculta. Si el catálogo falla, aparece un mensaje con el botón "Reintentar".
- **¿Qué es SRI?** Subresource Integrity: un hash del archivo que el navegador verifica antes de ejecutarlo.
- **¿Por qué Kanban además de Scrum?** Scrum da el ritmo por sprint y Kanban da visibilidad diaria y limita el trabajo en curso.
- **¿Qué es un segmento reutilizable?** Una función o un estilo escrito una sola vez que sirve para varios componentes. Por ejemplo, `crear()` arma las tarjetas, el carrusel, el modal y el carrito.
- **¿Qué es un servicio web?** Una comunicación cliente-servidor por HTTP: el navegador envía una solicitud (GET) y el servidor responde con datos (JSON).
