# PixelMarket — Base de datos relacional (EV03)

PixelMarket usa **una base de datos MySQL (`pixelmarket_db`) con 13 tablas en tercera forma normal**, organizadas en 4 módulos y unidas por 12 llaves foráneas.

![Modelo entidad-relación](../docs/img/diagrama-er.png)

## 1. Bases de datos identificadas

| Módulo | Tablas | Para qué se necesita |
| --- | --- | --- |
| **Catálogo** | `categorias`, `productos`, `especificaciones_producto`, `imagenes_producto`, `etiquetas`, `producto_etiqueta` | Lo que hoy entrega `api/productos.json`: productos, precio, stock, ficha técnica, imágenes y palabras de búsqueda |
| **Clientes** | `ciudades`, `clientes`, `direcciones` | Quién compra y a dónde se envía, con códigos DANE de municipios colombianos |
| **Ventas** | `pedidos`, `detalle_pedido`, `facturas` | El carrito convertido en pedido y la factura electrónica (cero papel) |
| **Referencia** | `tasas_cambio` | Histórico de la TRM que la tienda consume de datos.gov.co |

## 2. Relaciones

| Relación | Tipo | Cómo se implementa |
| --- | --- | --- |
| categoría → productos | 1 : N | `productos.id_categoria` (FK) |
| producto → especificaciones | 1 : N | `especificaciones_producto.id_producto` (FK, borrado en cascada) |
| producto → imágenes | 1 : N | `imagenes_producto.id_producto` (FK, borrado en cascada) |
| productos ↔ etiquetas | N : M | Tabla puente `producto_etiqueta` con llave primaria compuesta |
| cliente → direcciones | 1 : N | `direcciones.id_cliente` (FK) |
| ciudad → direcciones | 1 : N | `direcciones.id_ciudad` (FK) |
| cliente → pedidos | 1 : N | `pedidos.id_cliente` (FK) |
| dirección → pedidos | 1 : N | `pedidos.id_direccion` (FK) |
| pedidos ↔ productos | N : M | Tabla `detalle_pedido` (cantidad y precio del momento) |
| pedido → factura | 1 : 1 | `facturas.id_pedido` es FK **y** `UNIQUE` |

**Reglas de integridad:** `CHECK (precio_cop > 0)`, `CHECK (cantidad > 0)`, valores únicos (sku, slug, correo, documento, código de pedido y número de factura), `ON DELETE RESTRICT` para no borrar categorías con productos ni clientes con pedidos, y `ON DELETE CASCADE` para borrar la ficha y las imágenes junto con su producto.

## 3. Archivos

| Archivo | Contenido |
| --- | --- |
| `01_esquema.sql` | Base de datos, 13 tablas, llaves, 10 índices y 3 vistas (`v_catalogo`, `v_ventas_por_categoria`, `v_sitemap`) |
| `02_datos.sql` | Datos iniciales: los 10 productos reales del catálogo, más clientes y pedidos **ficticios de prueba** |
| `03_consultas.sql` | 8 consultas que demuestran las relaciones (JOIN, N:M, agregados, TRM) |
| `generar_datos.py` | Crea `02_datos.sql` a partir de `api/productos.json`, para que la base de datos y la tienda tengan siempre los mismos productos |

## 4. Cómo instalarla (XAMPP / phpMyAdmin)

1. Inicia **MySQL** en XAMPP y abre `http://localhost/phpmyadmin`.
2. Pestaña **Importar** → `01_esquema.sql` → **Continuar**.
3. Repite con `02_datos.sql`.
4. En la pestaña **SQL**, pega las consultas de `03_consultas.sql`.

También funciona en MySQL Workbench: *File → Run SQL Script*.

## 5. Pruebas realizadas

El esquema y los datos se cargaron en un motor SQL de prueba (SQLite, adaptando solo la sintaxis propia de MySQL):

- Las **13 tablas, 12 llaves foráneas y 3 vistas** se crearon sin errores y la verificación de integridad no encontró problemas.
- Se cargaron 10 productos, 50 especificaciones, 41 etiquetas, 51 relaciones producto-etiqueta, 3 pedidos con 5 líneas de detalle y 2 facturas.
- Las 8 consultas devolvieron resultados coherentes. Por ejemplo, las ventas por categoría excluyen el pedido cancelado.
- La base de datos **rechazó** los datos inválidos:
  - un producto con una categoría inexistente;
  - una cantidad de cero;
  - una segunda factura para el mismo pedido;
  - un *slug* repetido;
  - borrar una categoría que tiene productos.
