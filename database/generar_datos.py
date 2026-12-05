"""Genera 02_datos.sql a partir de api/productos.json.

Así la base de datos y el servicio web de la tienda tienen exactamente los
mismos productos. Uso (desde la carpeta del proyecto):

    python database/generar_datos.py
"""
import json
import re
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CATALOGO = json.loads((RAIZ / "api" / "productos.json").read_text(encoding="utf-8"))["productos"]

CATEGORIAS = [
    # (clave, nombre, meta_descripcion, icono)
    ("perifericos", "Periféricos",
     "Teclados mecánicos, mouse ergonómicos y cámaras web con precio final en COP y garantía. Envíos a toda Colombia.",
     "bi-keyboard"),
    ("audio", "Audio",
     "Audífonos con cancelación de ruido y parlantes Bluetooth con ficha técnica clara y precio final en COP.",
     "bi-headphones"),
    ("almacenamiento", "Almacenamiento",
     "SSD NVMe y discos externos USB-C: velocidades reales, garantía y precio final en pesos colombianos.",
     "bi-device-ssd"),
    ("componentes", "Componentes",
     "Monitores, tarjetas gráficas y memoria RAM con compatibilidad explicada y precio final en COP.",
     "bi-cpu"),
]

CIUDADES = [  # (código DANE/DIVIPOLA, municipio, departamento)
    ("86320", "Orito", "Putumayo"), ("86001", "Mocoa", "Putumayo"),
    ("52001", "Pasto", "Nariño"), ("11001", "Bogotá D.C.", "Bogotá D.C."),
    ("05001", "Medellín", "Antioquia"), ("76001", "Cali", "Valle del Cauca"),
    ("08001", "Barranquilla", "Atlántico"),
]


def q(valor):
    """Literal SQL seguro (comillas simples escapadas) o NULL."""
    if valor is None:
        return "NULL"
    if isinstance(valor, bool):
        return "1" if valor else "0"
    if isinstance(valor, (int, float)):
        return str(valor)
    return "'" + str(valor).replace("'", "''") + "'"


def slug(texto):
    base = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", base).strip("-")


def recortar(texto, maximo):
    """Recorta en la última palabra completa sin pasar del máximo (reglas SEO)."""
    if len(texto) <= maximo:
        return texto
    corte = texto[: maximo - 1].rsplit(" ", 1)[0].rstrip(",.;:·")
    return corte + "…"


def garantia_meses(especificaciones):
    texto = especificaciones.get("Garantía", "")
    numero = re.search(r"\d+", texto)
    return int(numero.group()) if numero else None  # "De por vida limitada" → NULL


def pesos(valor):
    return f"{valor:,}".replace(",", ".")


lineas = [
    "-- =============================================================================",
    "-- PixelMarket · Datos iniciales (generado por database/generar_datos.py)",
    "-- Productos tomados de api/productos.json. Clientes y pedidos: DATOS FICTICIOS DE PRUEBA.",
    "-- =============================================================================",
    "USE pixelmarket_db;",
    "",
    "-- Categorías",
]
id_categoria = {}
for i, (clave, nombre, meta, icono) in enumerate(CATEGORIAS, start=1):
    id_categoria[clave] = i
    lineas.append(f"INSERT INTO categorias (id_categoria, nombre, slug, meta_descripcion, icono) VALUES "
                  f"({i}, {q(nombre)}, {q(clave)}, {q(meta)}, {q(icono)});")

lineas += ["", "-- Productos (10)"]
etiquetas = sorted({e for p in CATALOGO for e in p["etiquetas"]})
id_etiqueta = {e: i for i, e in enumerate(etiquetas, start=1)}
specs, imagenes, puentes = [], [], []
for i, p in enumerate(CATALOGO, start=1):
    meses = garantia_meses(p["especificaciones"])
    garantia_txt = f"Garantía de {meses} meses" if meses else "Garantía de por vida limitada"
    meta_titulo = recortar(f"{p['nombre']} | PixelMarket", 60)
    meta_desc = recortar(f"{p['resumen']} Precio final ${pesos(p['precio'])} COP con IVA. "
                         f"{garantia_txt}. Envío a toda Colombia.", 160)
    lineas.append(
        "INSERT INTO productos (id_producto, sku, id_categoria, nombre, slug, resumen, precio_cop, stock, "
        "garantia_meses, destacado, meta_titulo, meta_descripcion) VALUES "
        f"({i}, {q(p['id'])}, {id_categoria[p['categoria']]}, {q(p['nombre'])}, {q(slug(p['nombre']))}, "
        f"{q(p['resumen'])}, {p['precio']}, {p['stock']}, {q(meses)}, {q(p['destacado'])}, "
        f"{q(meta_titulo)}, {q(meta_desc)});")
    for orden, (atributo, valor) in enumerate(p["especificaciones"].items(), start=1):
        specs.append(f"({i}, {q(atributo)}, {q(valor)}, {orden})")
    imagenes.append(f"({i}, {q(p['imagen'])}, {q(p['alt'])}, 400, 300, 1, 1)")
    puentes += [f"({i}, {id_etiqueta[e]})" for e in p["etiquetas"]]

lineas += ["", "-- Ficha técnica (especificaciones)",
           "INSERT INTO especificaciones_producto (id_producto, atributo, valor, orden) VALUES",
           ",\n".join(specs) + ";",
           "", "-- Imágenes con texto alternativo (SEO + accesibilidad)",
           "INSERT INTO imagenes_producto (id_producto, url, texto_alternativo, ancho_px, alto_px, es_principal, orden) VALUES",
           ",\n".join(imagenes) + ";",
           "", "-- Etiquetas y relación N:M producto_etiqueta",
           "INSERT INTO etiquetas (id_etiqueta, nombre) VALUES",
           ",\n".join(f"({id_etiqueta[e]}, {q(e)})" for e in etiquetas) + ";",
           "INSERT INTO producto_etiqueta (id_producto, id_etiqueta) VALUES",
           ",\n".join(puentes) + ";",
           "", "-- Ciudades (códigos DIVIPOLA del DANE)",
           "INSERT INTO ciudades (id_ciudad, codigo_dane, nombre, departamento) VALUES",
           ",\n".join(f"({i}, {q(c)}, {q(n)}, {q(d)})" for i, (c, n, d) in enumerate(CIUDADES, start=1)) + ";"]

# --- Datos ficticios de prueba (no son personas reales) ---
clientes = [
    (1, "CC", "1000000001", "Laura", "Prueba Gómez", "laura.prueba@ejemplo.com", "3000000001", 1),
    (2, "CC", "1000000002", "Andrés", "Demo Rojas", "andres.demo@ejemplo.com", "3000000002", 1),
    (3, "CE", "E0000003", "Sofía", "Ensayo Díaz", "sofia.ensayo@ejemplo.com", None, 1),
]
direcciones = [  # (id, id_cliente, id_ciudad, direccion, barrio, principal)
    (1, 1, 1, "Calle 5 # 10-20", "Centro", 1),
    (2, 2, 4, "Carrera 7 # 45-10 Apto 301", "Chapinero", 1),
    (3, 3, 5, "Calle 50 # 40-15", "Laureles", 1),
]
pedidos = [  # (id, código, cliente, dirección, fecha, estado, pago, [(id_producto, cantidad)])
    (1, "PM-000001", 1, 1, "2026-11-25 10:15:00", "entregado", "nequi", [(1, 1), (4, 1)]),
    (2, "PM-000002", 2, 2, "2026-11-28 18:40:00", "pagado", "pse", [(3, 2), (8, 2)]),
    (3, "PM-000003", 3, 3, "2026-12-01 09:05:00", "cancelado", "tarjeta", [(5, 1)]),
]
precio = {i: p["precio"] for i, p in enumerate(CATALOGO, start=1)}

lineas += ["", "-- Clientes (FICTICIOS, solo para pruebas)",
           "INSERT INTO clientes (id_cliente, tipo_documento, numero_documento, nombres, apellidos, correo, telefono, acepta_datos) VALUES",
           ",\n".join("(" + ", ".join(q(v) for v in c) + ")" for c in clientes) + ";",
           "INSERT INTO direcciones (id_direccion, id_cliente, id_ciudad, direccion, barrio, es_principal) VALUES",
           ",\n".join("(" + ", ".join(q(v) for v in d) + ")" for d in direcciones) + ";",
           "", "-- Pedidos, detalle y facturas (totales calculados a partir del precio de cada producto)"]
factura = 0
for pid, codigo, cliente, direccion, fecha, estado, pago, items in pedidos:
    subtotal = sum(precio[prod] * cant for prod, cant in items)
    lineas.append("INSERT INTO pedidos (id_pedido, codigo, id_cliente, id_direccion, fecha_pedido, estado, metodo_pago, "
                  f"subtotal_cop, envio_cop, total_cop) VALUES ({pid}, {q(codigo)}, {cliente}, {direccion}, {q(fecha)}, "
                  f"{q(estado)}, {q(pago)}, {subtotal}, 0, {subtotal});")
    for prod, cant in items:
        lineas.append("INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario_cop, subtotal_cop) "
                      f"VALUES ({pid}, {prod}, {cant}, {precio[prod]}, {precio[prod] * cant});")
    if estado in ("pagado", "enviado", "entregado"):
        factura += 1
        lineas.append("INSERT INTO facturas (id_pedido, numero, fecha_emision, total_cop) VALUES "
                      f"({pid}, {q(f'FE-{factura:04d}')}, {q(fecha)}, {subtotal});")

lineas += ["", "-- TRM consultada por la tienda en datos.gov.co",
           "INSERT INTO tasas_cambio (fecha_vigencia, valor_cop) VALUES ('2026-11-24', 3505.92), ('2026-12-01', 3495.77);", ""]

(RAIZ / "database" / "02_datos.sql").write_text("\n".join(lineas), encoding="utf-8", newline="\n")
print(f"02_datos.sql generado: {len(CATALOGO)} productos, {len(specs)} especificaciones, "
      f"{len(etiquetas)} etiquetas, {len(puentes)} relaciones producto-etiqueta.")
