# PixelMarket — Metodología ágil (Scrum + Kanban)

Evidencia **GA7-220501102-AA1-EV02**: sustentación de las metodologías ágiles y herramientas de programación.

PixelMarket se gestiona con **Scrum** para planear el trabajo en *sprints* de 2 semanas y con un **tablero Kanban** para ver el avance de cada tarea día a día. Esta combinación se conoce como *Scrumban*. Se eligió porque el equipo es pequeño, los requisitos cambian con cada evidencia del SENA y se necesita entregar algo funcional al final de cada fase.

## 1. Roles

| Rol Scrum | Quién | Responsabilidad en PixelMarket |
| --- | --- | --- |
| Product Owner | Instructora Eliana Ospina Pérez (cliente académico) | Define qué se evalúa en cada evidencia y acepta o rechaza los incrementos. |
| Scrum Master | Raúl Andrés Cerón Andrade | Quita bloqueos, cuida el tablero y que se cumplan los eventos. |
| Equipo de desarrollo | Raúl Andrés Cerón Andrade (y compañeros si el trabajo es colaborativo) | Diseña, programa, prueba y documenta. |

## 2. Eventos (adaptados a un equipo pequeño)

| Evento | Frecuencia | Duración | Resultado |
| --- | --- | --- | --- |
| Sprint Planning | Inicio de cada sprint | 30 min | Historias elegidas del backlog y movidas a "Por hacer". |
| Daily (seguimiento) | Cada día de trabajo | 10 min | Qué hice, qué haré y qué me bloquea (nota en la tarjeta). |
| Sprint Review | Fin del sprint | 30 min | Demo del incremento con Live Server o GitHub Pages. |
| Retrospectiva | Fin del sprint | 15 min | Una mejora concreta para el siguiente sprint. |

## 3. Tablero Kanban

Herramienta: **GitHub Projects**, vinculado al repositorio: [tablero PixelMarket — Scrum/Kanban](https://github.com/users/andresceronandrade253-stack/projects/1). Cada historia es un *issue* con criterios de aceptación y campos **Sprint** y **Puntos**. **Trello** sirve como alternativa.

| Columna | Regla de entrada | Límite WIP |
| --- | --- | --- |
| Backlog | Historia escrita con criterios de aceptación | — |
| Por hacer (Sprint) | Elegida en el Sprint Planning | — |
| En progreso | Rama `feature/...` creada | **2** |
| En revisión | Pull request abierto con la plantilla llena | 2 |
| Hecho | Cumple la Definición de Hecho y está fusionado en `main` | — |

**WIP (Work In Progress)** es el número máximo de tarjetas en una columna. Limitarlo obliga a terminar antes de empezar algo nuevo.

## 4. Product Backlog

Las estimaciones se dan en puntos de historia (escala Fibonacci: 1, 2, 3, 5, 8).

| ID | Historia de usuario | Pts | Sprint | Estado |
| --- | --- | --- | --- | --- |
| HU-01 | Como visitante quiero ver el catálogo en tarjetas para conocer los productos y su precio en COP | 5 | S1 | Hecho |
| HU-02 | Como visitante quiero buscar por nombre aunque escriba sin tildes para encontrar rápido lo que necesito | 3 | S1 | Hecho |
| HU-03 | Como visitante quiero filtrar por categoría y ordenar por precio para comparar opciones | 3 | S1 | Hecho |
| HU-04 | Como comprador quiero ver la ficha técnica en una ventana para revisar compatibilidad y garantía | 5 | S1 | Hecho |
| HU-05 | Como comprador quiero un carrito que recuerde mis productos al recargar para no perder mi selección | 8 | S1 | Hecho |
| HU-06 | Como usuario de teclado o lector de pantalla quiero navegar toda la tienda para comprar sin barreras | 5 | S1 | Hecho |
| HU-07 | Como visitante quiero ver un carrusel de destacados para descubrir las ofertas de la semana | 3 | S2 | Hecho |
| HU-08 | Como comprador quiero ver la TRM del día y la referencia en USD para comparar con tiendas internacionales | 3 | S2 | Hecho |
| HU-09 | Como administrador quiero que el catálogo llegue de un servicio JSON para actualizarlo sin tocar el código | 5 | S2 | Hecho |
| HU-10 | Como equipo queremos el código en GitHub con ramas y commits para tener respaldo e historial | 2 | S2 | Hecho |
| HU-11 | Como comprador quiero un formulario de checkout validado para finalizar mi pedido | 8 | S3 | Backlog |
| HU-12 | Como administrador quiero una base de datos de productos, clientes y pedidos para gestionar ventas | 8 | S3 | Backlog |
| HU-13 | Como dueño del negocio quiero buenas prácticas SEO para aparecer en Google | 5 | S3 | Backlog |
| HU-14 | Como equipo queremos auditar con Lighthouse y publicar en GitHub Pages para tener la tienda en línea | 5 | S4 | Backlog |

### Criterios de aceptación de ejemplo (HU-08)

- **Dado** que el servicio de datos.gov.co responde, **cuando** cargo la página, **entonces** veo "Dólar hoy" con el valor y la fecha de la TRM.
- **Dado** que abro la ficha de un producto, **entonces** veo su precio de referencia en USD.
- **Dado** que el servicio no responde en 6 segundos, **entonces** la tienda funciona igual y el bloque de la TRM no aparece.

## 5. Sprints

| Sprint | Fechas | Objetivo | Evidencia SENA | Puntos |
| --- | --- | --- | --- | --- |
| S1 | 10 – 23 nov 2026 | Tienda funcional y accesible con HTML, CSS y JS | GA7-AA1-EV01 | 29 |
| S2 | 24 nov – 7 dic 2026 | Frameworks, servicios web, Git y metodología ágil | GA7-AA1-EV02 | 13 |
| S3 | 8 – 21 dic 2026 | Base de datos, SEO y checkout | GA7-AA1-EV03 | 21 |
| S4 | Siguiente guía | Auditoría Lighthouse y despliegue | Fase 5 | 5 |

## 6. Definición de Hecho (DoD)

Una historia está **Hecha** solo si:

- [ ] Funciona en Chrome, Edge y Firefox y en un ancho móvil de 375 px.
- [ ] Se puede usar solo con teclado, y el foco es visible.
- [ ] No aparecen errores en la consola del navegador.
- [ ] El código tiene comentarios JSDoc y sigue `.editorconfig`.
- [ ] Está en un commit con mensaje convencional y fusionado en `main` mediante pull request.
- [ ] La documentación (README o `docs/`) está actualizada.

## 7. Cómo agiliza el desarrollo

| Práctica o herramienta | Tiempo que ahorra |
| --- | --- |
| Swiper por CDN | Evita programar desde cero el carrusel táctil, la paginación y la accesibilidad, unas 300 líneas de código. |
| Bootstrap Icons por CDN | Más de 2.000 iconos listos, sin diseñar SVG uno por uno. |
| Catálogo como servicio JSON | Para cambiar precios o stock solo se edita el JSON; el código no se toca. |
| Git + GitHub | Respaldo en la nube, historial para volver atrás y trabajo en paralelo con ramas. |
| Tablero Kanban | Se ve qué falta, se evita empezar demasiadas tareas a la vez y los bloqueos aparecen temprano. |
| Live Server | La página se recarga sola al guardar, sin pasos manuales. |
