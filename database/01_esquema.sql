-- =============================================================================
-- PixelMarket · Base de datos relacional
-- Evidencia GA7-220501102-AA1-EV03 · SENA · Tecnólogo en Desarrollo Multimedia y Web
-- Motor: MySQL 8 / MariaDB 10.6 (InnoDB, utf8mb4). Ejecutar en phpMyAdmin o MySQL Workbench.
--
-- Una base de datos (pixelmarket_db) organizada en 4 módulos, 13 tablas en 3FN:
--   CATÁLOGO   : categorias, productos, especificaciones_producto, imagenes_producto,
--                etiquetas, producto_etiqueta
--   CLIENTES   : ciudades, clientes, direcciones
--   VENTAS     : pedidos, detalle_pedido, facturas
--   REFERENCIA : tasas_cambio (histórico de la TRM consumida del servicio web)
--
-- Campos pensados para SEO: slug (URL amigable), meta_titulo, meta_descripcion,
-- texto_alternativo de imágenes y fecha_actualizacion (para el sitemap).
-- =============================================================================

CREATE DATABASE IF NOT EXISTS pixelmarket_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE pixelmarket_db;

-- -----------------------------------------------------------------------------
-- MÓDULO CATÁLOGO
-- -----------------------------------------------------------------------------

-- Categorías del catálogo (Periféricos, Audio, Almacenamiento, Componentes).
CREATE TABLE categorias (
  id_categoria       INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre             VARCHAR(60)  NOT NULL,
  slug               VARCHAR(70)  NOT NULL UNIQUE,      -- SEO: /categoria/perifericos
  meta_descripcion   VARCHAR(160) NOT NULL,             -- SEO: snippet en Google
  icono              VARCHAR(40)  NULL                  -- clase de Bootstrap Icons
) ENGINE=InnoDB;

-- Productos que se venden. Un producto pertenece a UNA categoría (1:N).
CREATE TABLE productos (
  id_producto        INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  sku                VARCHAR(20)  NOT NULL UNIQUE,      -- código interno: pm-001
  id_categoria       INT UNSIGNED NOT NULL,
  nombre             VARCHAR(120) NOT NULL,
  slug               VARCHAR(140) NOT NULL UNIQUE,      -- SEO: /producto/teclado-mecanico-tkl
  resumen            VARCHAR(255) NOT NULL,
  precio_cop         DECIMAL(12,0) NOT NULL CHECK (precio_cop > 0),
  stock              INT UNSIGNED NOT NULL DEFAULT 0,
  garantia_meses     SMALLINT UNSIGNED NULL,           -- NULL = garantía de por vida limitada
  destacado          TINYINT(1)   NOT NULL DEFAULT 0,
  activo             TINYINT(1)   NOT NULL DEFAULT 1,
  meta_titulo        VARCHAR(60)  NOT NULL,             -- SEO: <title> (máx. 60)
  meta_descripcion   VARCHAR(160) NOT NULL,             -- SEO: <meta description> (máx. 160)
  fecha_creacion     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,  -- SEO: <lastmod> del sitemap
  CONSTRAINT fk_producto_categoria FOREIGN KEY (id_categoria)
    REFERENCES categorias (id_categoria) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Ficha técnica: un producto tiene MUCHAS especificaciones (1:N).
CREATE TABLE especificaciones_producto (
  id_especificacion  INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_producto        INT UNSIGNED NOT NULL,
  atributo           VARCHAR(60)  NOT NULL,             -- Ej.: Conectividad
  valor              VARCHAR(160) NOT NULL,             -- Ej.: USB-C desmontable
  orden              TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_especificacion_producto FOREIGN KEY (id_producto)
    REFERENCES productos (id_producto) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT uq_especificacion UNIQUE (id_producto, atributo)
) ENGINE=InnoDB;

-- Imágenes: un producto tiene MUCHAS imágenes (1:N). El texto alternativo es SEO y accesibilidad.
CREATE TABLE imagenes_producto (
  id_imagen          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_producto        INT UNSIGNED NOT NULL,
  url                VARCHAR(255) NOT NULL,             -- assets/img/teclado-mecanico.webp
  texto_alternativo  VARCHAR(160) NOT NULL,             -- SEO + WCAG 1.1.1
  ancho_px           SMALLINT UNSIGNED NOT NULL DEFAULT 400,
  alto_px            SMALLINT UNSIGNED NOT NULL DEFAULT 300,
  es_principal       TINYINT(1)   NOT NULL DEFAULT 0,
  orden              TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_imagen_producto FOREIGN KEY (id_producto)
    REFERENCES productos (id_producto) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- Etiquetas de búsqueda (teclado, bluetooth, gamer…). Alimentan la búsqueda y las palabras clave.
CREATE TABLE etiquetas (
  id_etiqueta        INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre             VARCHAR(40)  NOT NULL UNIQUE
) ENGINE=InnoDB;

-- Tabla puente: un producto tiene muchas etiquetas y una etiqueta está en muchos productos (N:M).
CREATE TABLE producto_etiqueta (
  id_producto        INT UNSIGNED NOT NULL,
  id_etiqueta        INT UNSIGNED NOT NULL,
  PRIMARY KEY (id_producto, id_etiqueta),
  CONSTRAINT fk_pe_producto FOREIGN KEY (id_producto)
    REFERENCES productos (id_producto) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_pe_etiqueta FOREIGN KEY (id_etiqueta)
    REFERENCES etiquetas (id_etiqueta) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- MÓDULO CLIENTES
-- -----------------------------------------------------------------------------

-- Municipios de Colombia a los que se envía.
CREATE TABLE ciudades (
  id_ciudad          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  codigo_dane        CHAR(5)      NOT NULL UNIQUE,      -- código DIVIPOLA del municipio
  nombre             VARCHAR(80)  NOT NULL,
  departamento       VARCHAR(60)  NOT NULL
) ENGINE=InnoDB;

-- Clientes registrados.
CREATE TABLE clientes (
  id_cliente         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  tipo_documento     ENUM('CC','CE','TI','NIT','PP') NOT NULL DEFAULT 'CC',
  numero_documento   VARCHAR(20)  NOT NULL,
  nombres            VARCHAR(80)  NOT NULL,
  apellidos          VARCHAR(80)  NOT NULL,
  correo             VARCHAR(120) NOT NULL UNIQUE,
  telefono           VARCHAR(20)  NULL,
  acepta_datos       TINYINT(1)   NOT NULL DEFAULT 0,   -- autorización Ley 1581 de 2012
  fecha_registro     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_cliente_documento UNIQUE (tipo_documento, numero_documento)
) ENGINE=InnoDB;

-- Direcciones de envío: un cliente tiene MUCHAS direcciones y cada una está en UNA ciudad.
CREATE TABLE direcciones (
  id_direccion       INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_cliente         INT UNSIGNED NOT NULL,
  id_ciudad          INT UNSIGNED NOT NULL,
  direccion          VARCHAR(160) NOT NULL,
  barrio             VARCHAR(80)  NULL,
  es_principal       TINYINT(1)   NOT NULL DEFAULT 0,
  CONSTRAINT fk_direccion_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes (id_cliente) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_direccion_ciudad FOREIGN KEY (id_ciudad)
    REFERENCES ciudades (id_ciudad) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- MÓDULO VENTAS
-- -----------------------------------------------------------------------------

-- Pedidos: un cliente hace MUCHOS pedidos; cada pedido va a UNA dirección.
CREATE TABLE pedidos (
  id_pedido          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  codigo             VARCHAR(12)  NOT NULL UNIQUE,      -- PM-000001
  id_cliente         INT UNSIGNED NOT NULL,
  id_direccion       INT UNSIGNED NOT NULL,
  fecha_pedido       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  estado             ENUM('pendiente','pagado','enviado','entregado','cancelado') NOT NULL DEFAULT 'pendiente',
  metodo_pago        ENUM('tarjeta','pse','nequi','contraentrega') NOT NULL,
  subtotal_cop       DECIMAL(12,0) NOT NULL DEFAULT 0,
  envio_cop          DECIMAL(12,0) NOT NULL DEFAULT 0,
  total_cop          DECIMAL(12,0) NOT NULL DEFAULT 0,
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes (id_cliente) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_pedido_direccion FOREIGN KEY (id_direccion)
    REFERENCES direcciones (id_direccion) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Detalle: resuelve la relación N:M entre pedidos y productos, con cantidad y precio del momento.
CREATE TABLE detalle_pedido (
  id_detalle         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_pedido          INT UNSIGNED NOT NULL,
  id_producto        INT UNSIGNED NOT NULL,
  cantidad           SMALLINT UNSIGNED NOT NULL CHECK (cantidad > 0),
  precio_unitario_cop DECIMAL(12,0) NOT NULL,           -- precio congelado al comprar
  subtotal_cop       DECIMAL(12,0) NOT NULL,
  CONSTRAINT fk_detalle_pedido FOREIGN KEY (id_pedido)
    REFERENCES pedidos (id_pedido) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_detalle_producto FOREIGN KEY (id_producto)
    REFERENCES productos (id_producto) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT uq_detalle UNIQUE (id_pedido, id_producto)
) ENGINE=InnoDB;

-- Factura electrónica: cada pedido pagado tiene UNA factura (1:1). Cero papel.
CREATE TABLE facturas (
  id_factura         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_pedido          INT UNSIGNED NOT NULL UNIQUE,      -- UNIQUE convierte la relación en 1:1
  numero             VARCHAR(20)  NOT NULL UNIQUE,      -- FE-0001
  fecha_emision      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  total_cop          DECIMAL(12,0) NOT NULL,
  enviada_por_correo TINYINT(1)   NOT NULL DEFAULT 1,
  CONSTRAINT fk_factura_pedido FOREIGN KEY (id_pedido)
    REFERENCES pedidos (id_pedido) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- MÓDULO REFERENCIA
-- -----------------------------------------------------------------------------

-- Histórico de la TRM que la tienda consulta en datos.gov.co (servicio web de la EV02).
CREATE TABLE tasas_cambio (
  fecha_vigencia     DATE         NOT NULL PRIMARY KEY,
  valor_cop          DECIMAL(10,2) NOT NULL CHECK (valor_cop > 0),
  fuente             VARCHAR(60)  NOT NULL DEFAULT 'datos.gov.co (32sa-8pi3)'
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- ÍNDICES (optimización de las consultas más frecuentes)
-- -----------------------------------------------------------------------------
CREATE INDEX idx_productos_categoria   ON productos (id_categoria, activo);
CREATE INDEX idx_productos_precio      ON productos (precio_cop);
CREATE INDEX idx_productos_destacado   ON productos (destacado, activo);
CREATE INDEX idx_especificaciones_prod ON especificaciones_producto (id_producto);
CREATE INDEX idx_imagenes_producto     ON imagenes_producto (id_producto, es_principal);
CREATE INDEX idx_pe_etiqueta           ON producto_etiqueta (id_etiqueta);
CREATE INDEX idx_direcciones_cliente   ON direcciones (id_cliente);
CREATE INDEX idx_pedidos_cliente       ON pedidos (id_cliente, fecha_pedido);
CREATE INDEX idx_pedidos_estado        ON pedidos (estado);
CREATE INDEX idx_detalle_producto      ON detalle_pedido (id_producto);

-- -----------------------------------------------------------------------------
-- VISTAS (consultas listas para la tienda y para los informes)
-- -----------------------------------------------------------------------------

-- Catálogo público: lo que hoy entrega api/productos.json, ahora desde la base de datos.
CREATE VIEW v_catalogo AS
SELECT p.sku, p.nombre, p.slug, c.nombre AS categoria, c.slug AS categoria_slug,
       p.precio_cop, p.stock, p.destacado, p.meta_titulo, p.meta_descripcion,
       i.url AS imagen, i.texto_alternativo
FROM productos p
JOIN categorias c ON c.id_categoria = p.id_categoria
LEFT JOIN imagenes_producto i ON i.id_producto = p.id_producto AND i.es_principal = 1
WHERE p.activo = 1;

-- Ventas por categoría (solo pedidos que no se cancelaron).
CREATE VIEW v_ventas_por_categoria AS
SELECT c.nombre AS categoria,
       SUM(d.cantidad)      AS unidades_vendidas,
       SUM(d.subtotal_cop)  AS ventas_cop
FROM detalle_pedido d
JOIN pedidos    pe ON pe.id_pedido   = d.id_pedido AND pe.estado <> 'cancelado'
JOIN productos  p  ON p.id_producto  = d.id_producto
JOIN categorias c  ON c.id_categoria = p.id_categoria
GROUP BY c.nombre;

-- URLs para el sitemap.xml (SEO): página y fecha de última modificación.
CREATE VIEW v_sitemap AS
SELECT CONCAT('/producto/', slug) AS ruta, fecha_actualizacion AS ultima_modificacion
FROM productos WHERE activo = 1
UNION ALL
SELECT CONCAT('/categoria/', slug), NULL FROM categorias;
