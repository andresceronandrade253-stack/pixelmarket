-- =============================================================================
-- PixelMarket · Consultas de ejemplo (demuestran las relaciones entre tablas)
-- =============================================================================
USE pixelmarket_db;

-- 1. Catálogo público ordenado por precio (vista v_catalogo: productos + categorías + imágenes)
SELECT sku, nombre, categoria, precio_cop, stock FROM v_catalogo ORDER BY precio_cop;

-- 2. Ficha técnica completa de un producto (productos 1:N especificaciones_producto)
SELECT p.nombre, e.atributo, e.valor
FROM productos p JOIN especificaciones_producto e ON e.id_producto = p.id_producto
WHERE p.slug = 'ssd-nvme-m-2-1-tb-gen4'
ORDER BY e.orden;

-- 3. Búsqueda por etiqueta (relación N:M a través de producto_etiqueta)
SELECT p.nombre, p.precio_cop
FROM productos p
JOIN producto_etiqueta pe ON pe.id_producto = p.id_producto
JOIN etiquetas t          ON t.id_etiqueta  = pe.id_etiqueta
WHERE t.nombre = 'bluetooth';

-- 4. Pedidos con cliente, ciudad de envío y factura (si la tiene)
SELECT pe.codigo, pe.estado, CONCAT(c.nombres, ' ', c.apellidos) AS cliente,
       ci.nombre AS ciudad, pe.total_cop, f.numero AS factura
FROM pedidos pe
JOIN clientes    c  ON c.id_cliente    = pe.id_cliente
JOIN direcciones d  ON d.id_direccion  = pe.id_direccion
JOIN ciudades    ci ON ci.id_ciudad    = d.id_ciudad
LEFT JOIN facturas f ON f.id_pedido    = pe.id_pedido
ORDER BY pe.fecha_pedido;

-- 5. Ventas por categoría (vista v_ventas_por_categoria, excluye pedidos cancelados)
SELECT * FROM v_ventas_por_categoria ORDER BY ventas_cop DESC;

-- 6. Productos con poco stock (alerta de inventario)
SELECT sku, nombre, stock FROM productos WHERE activo = 1 AND stock <= 3 ORDER BY stock;

-- 7. Precio de referencia en USD con la TRM más reciente
SELECT p.nombre, p.precio_cop,
       ROUND(p.precio_cop / t.valor_cop, 2) AS precio_usd_referencia, t.fecha_vigencia
FROM productos p
CROSS JOIN (SELECT valor_cop, fecha_vigencia FROM tasas_cambio
            ORDER BY fecha_vigencia DESC LIMIT 1) t
WHERE p.destacado = 1;

-- 8. Datos SEO de cada producto para generar <title>, <meta description> y sitemap
SELECT slug, meta_titulo, CHAR_LENGTH(meta_titulo) AS largo_titulo,
       meta_descripcion, CHAR_LENGTH(meta_descripcion) AS largo_descripcion
FROM productos ORDER BY id_producto;
