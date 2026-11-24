# PixelMarket — Control de versiones con Git y GitHub

## 1. Instalación y configuración (una sola vez)

```powershell
winget install --id Git.Git -e
git config --global user.name "Raúl Andrés Cerón Andrade"
git config --global user.email "tu-correo@ejemplo.com"
git config --global init.defaultBranch main
```

## 2. Estrategia de ramas

| Rama | Para qué sirve |
| --- | --- |
| `main` | Código estable. Lo que se entrega al SENA y se publica en GitHub Pages. |
| `feature/<historia>` | Una rama por historia de usuario, por ejemplo `feature/hu-07-carrusel`. |
| `fix/<problema>` | Corrección de errores, por ejemplo `fix/foco-modal`. |

Flujo de trabajo:

1. Crear la rama: `git switch -c feature/hu-08-trm`.
2. Hacer commits pequeños.
3. Subir la rama: `git push -u origin feature/hu-08-trm`.
4. Abrir un pull request y llenar la plantilla.
5. Fusionar en `main` y mover la tarjeta del tablero a "Hecho".

## 3. Mensajes de commit (Conventional Commits)

```text
<tipo>(<alcance>): <descripción en presente>

feat(carrusel): integrar Swiper 11 por CDN con módulo a11y
fix(modal): devolver el foco al botón de origen
docs(agil): agregar backlog y definición de hecho
style(css): ajustar contraste del color de acento
refactor(app): cargar catálogo desde servicio JSON
```

Tipos: `feat` (nueva función), `fix` (corrección), `docs` (documentación), `style` (formato o estilos), `refactor` (reorganizar sin cambiar el comportamiento), `chore` (mantenimiento).

## 4. Versiones (etiquetas)

| Etiqueta | Contenido |
| --- | --- |
| `v1.0.0` | GA7-AA1-EV01: componentes gráficos e interactivos. |
| `v1.1.0` | GA7-AA1-EV02: frameworks, servicios web, Git y metodología ágil. |

## 5. Subir a GitHub (backup en la nube)

1. Crear un repositorio vacío en <https://github.com/new> llamado `pixelmarket`.
2. Conectarlo y subir:

```powershell
git remote add origin https://github.com/<tu-usuario>/pixelmarket.git
git push -u origin main --tags
```

3. Opcional: en **Settings → Pages**, elegir la rama `main` para publicar la tienda en `https://<tu-usuario>.github.io/pixelmarket/`.
