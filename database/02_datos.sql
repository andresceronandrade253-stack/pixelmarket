-- =============================================================================
-- PixelMarket · Datos iniciales (generado por database/generar_datos.py)
-- Productos tomados de api/productos.json. Clientes y pedidos: DATOS FICTICIOS DE PRUEBA.
-- =============================================================================
USE pixelmarket_db;

-- Categorías
INSERT INTO categorias (id_categoria, nombre, slug, meta_descripcion, icono) VALUES (1, 'Periféricos', 'perifericos', 'Teclados mecánicos, mouse ergonómicos y cámaras web con precio final en COP y garantía. Envíos a toda Colombia.', 'bi-keyboard');
INSERT INTO categorias (id_categoria, nombre, slug, meta_descripcion, icono) VALUES (2, 'Audio', 'audio', 'Audífonos con cancelación de ruido y parlantes Bluetooth con ficha técnica clara y precio final en COP.', 'bi-headphones');
INSERT INTO categorias (id_categoria, nombre, slug, meta_descripcion, icono) VALUES (3, 'Almacenamiento', 'almacenamiento', 'SSD NVMe y discos externos USB-C: velocidades reales, garantía y precio final en pesos colombianos.', 'bi-device-ssd');
INSERT INTO categorias (id_categoria, nombre, slug, meta_descripcion, icono) VALUES (4, 'Componentes', 'componentes', 'Monitores, tarjetas gráficas y memoria RAM con compatibilidad explicada y precio final en COP.', 'bi-cpu');

-- Productos (10)
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (1, 'pm-001', 1, 'Teclado mecánico TKL Switch Red', 'teclado-mecanico-tkl-switch-red', 'Formato compacto, switches lineales y retroiluminación blanca.', 289900, 12, 12, 1, 'Teclado mecánico TKL Switch Red | PixelMarket', 'Formato compacto, switches lineales y retroiluminación blanca. Precio final $289.900 COP con IVA. Garantía de 12 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (2, 'pm-002', 2, 'Audífonos Studio Over-Ear ANC', 'audifonos-studio-over-ear-anc', 'Cancelación activa de ruido y 40 horas de batería.', 459900, 8, 12, 1, 'Audífonos Studio Over-Ear ANC | PixelMarket', 'Cancelación activa de ruido y 40 horas de batería. Precio final $459.900 COP con IVA. Garantía de 12 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (3, 'pm-003', 3, 'SSD NVMe M.2 1 TB Gen4', 'ssd-nvme-m-2-1-tb-gen4', 'Lectura hasta 7.000 MB/s para cargas de trabajo exigentes.', 379900, 20, 36, 1, 'SSD NVMe M.2 1 TB Gen4 | PixelMarket', 'Lectura hasta 7.000 MB/s para cargas de trabajo exigentes. Precio final $379.900 COP con IVA. Garantía de 36 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (4, 'pm-004', 1, 'Mouse ergonómico inalámbrico', 'mouse-ergonomico-inalambrico', 'Diseño que reduce la tensión de muñeca en jornadas largas.', 129900, 3, 12, 0, 'Mouse ergonómico inalámbrico | PixelMarket', 'Diseño que reduce la tensión de muñeca en jornadas largas. Precio final $129.900 COP con IVA. Garantía de 12 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (5, 'pm-005', 4, 'Monitor IPS 27" QHD 165 Hz', 'monitor-ips-27-qhd-165-hz', 'Resolución 2560 × 1440, colores precisos y alta tasa de refresco.', 1249900, 5, 24, 1, 'Monitor IPS 27" QHD 165 Hz | PixelMarket', 'Resolución 2560 × 1440, colores precisos y alta tasa de refresco. Precio final $1.249.900 COP con IVA. Garantía de 24 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (6, 'pm-006', 1, 'Cámara web 4K con micrófono dual', 'camara-web-4k-con-microfono-dual', 'Ideal para clases virtuales, teletrabajo y streaming.', 319900, 10, 12, 0, 'Cámara web 4K con micrófono dual | PixelMarket', 'Ideal para clases virtuales, teletrabajo y streaming. Precio final $319.900 COP con IVA. Garantía de 12 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (7, 'pm-007', 4, 'Tarjeta gráfica 8 GB GDDR6', 'tarjeta-grafica-8-gb-gddr6', 'Rendimiento fluido en 1080p y aceleración para edición de video.', 1599900, 2, 36, 0, 'Tarjeta gráfica 8 GB GDDR6 | PixelMarket', 'Rendimiento fluido en 1080p y aceleración para edición de video. Precio final $1.599.900 COP con IVA. Garantía de 36 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (8, 'pm-008', 4, 'Memoria RAM DDR4 16 GB 3200 MHz', 'memoria-ram-ddr4-16-gb-3200-mhz', 'Actualización sencilla para acelerar tu equipo de escritorio.', 189900, 15, NULL, 0, 'Memoria RAM DDR4 16 GB 3200 MHz | PixelMarket', 'Actualización sencilla para acelerar tu equipo de escritorio. Precio final $189.900 COP con IVA. Garantía de por vida limitada. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (9, 'pm-009', 2, 'Parlante Bluetooth portátil IPX7', 'parlante-bluetooth-portatil-ipx7', 'Resistente al agua, 20 horas de batería y sonido 360°.', 219900, 0, 12, 0, 'Parlante Bluetooth portátil IPX7 | PixelMarket', 'Resistente al agua, 20 horas de batería y sonido 360°. Precio final $219.900 COP con IVA. Garantía de 12 meses. Envío a toda Colombia.');
INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES (10, 'pm-010', 3, 'Disco externo USB-C 2 TB', 'disco-externo-usb-c-2-tb', 'Copias de seguridad portátiles con cifrado por hardware.', 349900, 7, 24, 0, 'Disco externo USB-C 2 TB | PixelMarket', 'Copias de seguridad portátiles con cifrado por hardware. Precio final $349.900 COP con IVA. Garantía de 24 meses. Envío a toda Colombia.');

-- Ficha técnica (especificaciones)
INSERT INTO especificaciones_producto (id_producto, atributo, valor, orden) VALUES
(1, 'Dimensiones', '36 × 13 × 4 cm · 780 g', 1),
(1, 'Conectividad', 'USB-C desmontable, cable de 1,8 m', 2),
(1, 'Compatibilidad', 'Windows, macOS, Linux', 3),
(1, 'Switches', 'Lineales tipo Red, 45 g, hot-swap', 4),
(1, 'Garantía', '12 meses', 5),
(2, 'Dimensiones', '19 × 17 × 8 cm · 250 g', 1),
(2, 'Conectividad', 'Bluetooth 5.3, jack 3,5 mm', 2),
(2, 'Batería', 'Hasta 40 h (ANC apagado)', 3),
(2, 'Respuesta', '20 Hz – 20 kHz', 4),
(2, 'Garantía', '12 meses', 5),
(3, 'Formato', 'M.2 2280', 1),
(3, 'Interfaz', 'PCIe 4.0 x4, NVMe 1.4', 2),
(3, 'Velocidad', 'Lectura 7.000 MB/s · Escritura 6.000 MB/s', 3),
(3, 'Compatibilidad', 'Placas con ranura M.2 PCIe 3.0/4.0 y PS5', 4),
(3, 'Garantía', '36 meses', 5),
(4, 'Dimensiones', '12 × 8 × 4,5 cm · 98 g', 1),
(4, 'Conectividad', 'Receptor USB 2,4 GHz y Bluetooth', 2),
(4, 'Sensor', 'Óptico 4.000 DPI', 3),
(4, 'Batería', 'Recargable, hasta 70 días', 4),
(4, 'Garantía', '12 meses', 5),
(5, 'Dimensiones', '61 × 45 × 21 cm (con base) · 5,2 kg', 1),
(5, 'Conectividad', '2 × HDMI 2.0, DisplayPort 1.4', 2),
(5, 'Panel', 'IPS 27", 2560 × 1440, 165 Hz, 1 ms', 3),
(5, 'Color', '95 % DCI-P3', 4),
(5, 'Garantía', '24 meses', 5),
(6, 'Resolución', '4K a 30 fps · 1080p a 60 fps', 1),
(6, 'Conectividad', 'USB-C (incluye adaptador USB-A)', 2),
(6, 'Audio', 'Micrófono dual con reducción de ruido', 3),
(6, 'Compatibilidad', 'Zoom, Teams, Meet, OBS', 4),
(6, 'Garantía', '12 meses', 5),
(7, 'Memoria', '8 GB GDDR6, 128 bits', 1),
(7, 'Conectividad', 'HDMI 2.1, 3 × DisplayPort 1.4a', 2),
(7, 'Consumo', '160 W · fuente recomendada 550 W', 3),
(7, 'Dimensiones', '24 × 12 cm, doble ranura', 4),
(7, 'Garantía', '36 meses', 5),
(8, 'Capacidad', '16 GB (1 × 16 GB)', 1),
(8, 'Velocidad', '3200 MHz, CL16', 2),
(8, 'Formato', 'DIMM 288 pines (escritorio)', 3),
(8, 'Voltaje', '1,35 V', 4),
(8, 'Garantía', 'De por vida limitada', 5),
(9, 'Potencia', '20 W RMS', 1),
(9, 'Conectividad', 'Bluetooth 5.3, USB-C', 2),
(9, 'Protección', 'IPX7 (sumergible 1 m)', 3),
(9, 'Batería', 'Hasta 20 h', 4),
(9, 'Garantía', '12 meses', 5),
(10, 'Capacidad', '2 TB', 1),
(10, 'Conectividad', 'USB 3.2 Gen 1 (USB-C)', 2),
(10, 'Velocidad', 'Hasta 140 MB/s', 3),
(10, 'Seguridad', 'Cifrado AES de 256 bits', 4),
(10, 'Garantía', '24 meses', 5);

-- Imágenes con texto alternativo (SEO + accesibilidad)
INSERT INTO imagenes_producto (id_producto, url, texto_alternativo, ancho_px, alto_px, es_principal, orden) VALUES
(1, 'assets/img/teclado-mecanico.svg', 'Teclado mecánico compacto sin teclado numérico, con teclas grises y barra espaciadora verde', 400, 300, 1, 1),
(2, 'assets/img/audifonos-studio.svg', 'Audífonos de diadema negros con almohadillas azules', 400, 300, 1, 1),
(3, 'assets/img/ssd-nvme-1tb.svg', 'Unidad de estado sólido M.2 NVMe de 1 TB con chips de memoria y conector dorado', 400, 300, 1, 1),
(4, 'assets/img/mouse-ergonomico.svg', 'Mouse negro de forma ergonómica con rueda de desplazamiento verde', 400, 300, 1, 1),
(5, 'assets/img/monitor-ips-27.svg', 'Monitor de 27 pulgadas con bordes delgados y base metálica', 400, 300, 1, 1),
(6, 'assets/img/webcam-4k.svg', 'Cámara web negra con lente azul montada sobre una base', 400, 300, 1, 1),
(7, 'assets/img/tarjeta-grafica.svg', 'Tarjeta gráfica con dos ventiladores y conector PCIe dorado', 400, 300, 1, 1),
(8, 'assets/img/memoria-ram.svg', 'Módulo de memoria RAM azul con chips negros', 400, 300, 1, 1),
(9, 'assets/img/audifonos-studio.svg', 'Ilustración de audio de referencia para el parlante portátil', 400, 300, 1, 1),
(10, 'assets/img/ssd-nvme-1tb.svg', 'Ilustración de unidad de almacenamiento de referencia para el disco externo', 400, 300, 1, 1);

-- Etiquetas y relación N:M producto_etiqueta
INSERT INTO etiquetas (id_etiqueta, nombre) VALUES
(1, '4k'),
(2, 'almacenamiento'),
(3, 'anc'),
(4, 'audifonos'),
(5, 'backup'),
(6, 'bluetooth'),
(7, 'camara'),
(8, 'ddr4'),
(9, 'disco'),
(10, 'diseño'),
(11, 'ergonomico'),
(12, 'escritorio'),
(13, 'externo'),
(14, 'gamer'),
(15, 'gpu'),
(16, 'grafica'),
(17, 'inalambrico'),
(18, 'ips'),
(19, 'm.2'),
(20, 'mecanico'),
(21, 'memoria'),
(22, 'monitor'),
(23, 'mouse'),
(24, 'musica'),
(25, 'nvme'),
(26, 'oficina'),
(27, 'pantalla'),
(28, 'parlante'),
(29, 'pcie'),
(30, 'portatil'),
(31, 'qhd'),
(32, 'ram'),
(33, 'raton'),
(34, 'ssd'),
(35, 'streaming'),
(36, 'tarjeta'),
(37, 'teclado'),
(38, 'teletrabajo'),
(39, 'usb-c'),
(40, 'video'),
(41, 'webcam');
INSERT INTO producto_etiqueta (id_producto, id_etiqueta) VALUES
(1, 37),
(1, 20),
(1, 14),
(1, 39),
(1, 26),
(2, 4),
(2, 6),
(2, 17),
(2, 3),
(2, 24),
(3, 34),
(3, 25),
(3, 19),
(3, 9),
(3, 2),
(3, 29),
(4, 23),
(4, 33),
(4, 17),
(4, 11),
(4, 26),
(5, 22),
(5, 27),
(5, 18),
(5, 31),
(5, 14),
(5, 10),
(6, 41),
(6, 7),
(6, 1),
(6, 35),
(6, 38),
(7, 15),
(7, 36),
(7, 16),
(7, 40),
(7, 14),
(7, 29),
(8, 32),
(8, 21),
(8, 8),
(8, 12),
(9, 28),
(9, 6),
(9, 30),
(9, 24),
(10, 9),
(10, 13),
(10, 39),
(10, 5),
(10, 2);

-- Ciudades (códigos DIVIPOLA del DANE)
INSERT INTO ciudades (id_ciudad, codigo_dane, nombre, departamento) VALUES
(1, '86320', 'Orito', 'Putumayo'),
(2, '86001', 'Mocoa', 'Putumayo'),
(3, '52001', 'Pasto', 'Nariño'),
(4, '11001', 'Bogotá D.C.', 'Bogotá D.C.'),
(5, '05001', 'Medellín', 'Antioquia'),
(6, '76001', 'Cali', 'Valle del Cauca'),
(7, '08001', 'Barranquilla', 'Atlántico');

-- Clientes (FICTICIOS, solo para pruebas)
INSERT INTO clientes (id_cliente, tipo_documento, numero_documento, nombres, apellidos, correo, telefono, acepta_datos) VALUES
(1, 'CC', '1000000001', 'Laura', 'Prueba Gómez', 'laura.prueba@ejemplo.com', '3000000001', 1),
(2, 'CC', '1000000002', 'Andrés', 'Demo Rojas', 'andres.demo@ejemplo.com', '3000000002', 1),
(3, 'CE', 'E0000003', 'Sofía', 'Ensayo Díaz', 'sofia.ensayo@ejemplo.com', NULL, 1);
INSERT INTO direcciones (id_direccion, id_cliente, id_ciudad, direccion, barrio, es_principal) VALUES
(1, 1, 1, 'Calle 5 # 10-20', 'Centro', 1),
(2, 2, 4, 'Carrera 7 # 45-10 Apto 301', 'Chapinero', 1),
(3, 3, 5, 'Calle 50 # 40-15', 'Laureles', 1);

-- Pedidos, detalle y facturas (totales calculados a partir del precio de cada producto)
INSERT INTO pedidos (id_pedido, codigo, id_cliente, id_direccion, fecha_pedido, estado, metodo_pago, subtotal_cop, envio_cop, total_cop) VALUES (1, 'PM-000001', 1, 1, '2026-11-25 10:15:00', 'entregado', 'nequi', 419800, 0, 419800);
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) VALUES (1, 1, 1, 289900, 289900);
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) VALUES (1, 4, 1, 129900, 129900);
INSERT INTO facturas (id_pedido, numero, fecha_emision, total_cop) VALUES (1, 'FE-0001', '2026-11-25 10:15:00', 419800);
INSERT INTO pedidos (id_pedido, codigo, id_cliente, id_direccion, fecha_pedido, estado, metodo_pago, subtotal_cop, envio_cop, total_cop) VALUES (2, 'PM-000002', 2, 2, '2026-11-28 18:40:00', 'pagado', 'pse', 1139600, 0, 1139600);
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) VALUES (2, 3, 2, 379900, 759800);
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) VALUES (2, 8, 2, 189900, 379800);
INSERT INTO facturas (id_pedido, numero, fecha_emision, total_cop) VALUES (2, 'FE-0002', '2026-11-28 18:40:00', 1139600);
INSERT INTO pedidos (id_pedido, codigo, id_cliente, id_direccion, fecha_pedido, estado, metodo_pago, subtotal_cop, envio_cop, total_cop) VALUES (3, 'PM-000003', 3, 3, '2026-12-01 09:05:00', 'cancelado', 'tarjeta', 1249900, 0, 1249900);
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) VALUES (3, 5, 1, 1249900, 1249900);

-- TRM consultada por la tienda en datos.gov.co
INSERT INTO tasas_cambio (fecha_vigencia, valor_cop) VALUES ('2026-11-24', 3505.92), ('2026-12-01', 3495.77);
