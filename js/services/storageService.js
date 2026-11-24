/**
 * PixelMarket · Servicio de persistencia y formato.
 * Encapsula localStorage para que el resto de módulos no dependan de él
 * (facilita migrar a una API o a IndexedDB en fases posteriores).
 */

export const CLAVE_CARRITO = 'pixelmarket_cart_v1';

const formateadorCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/**
 * Formatea un valor entero en pesos colombianos. Ej.: 289900 → "$ 289.900".
 * @param {number} valor
 * @returns {string}
 */
export function formatearCOP(valor) {
  return formateadorCOP.format(valor);
}

const formateadorUSD = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 2,
});

/**
 * Convierte un precio en COP a USD de referencia usando la TRM.
 * @param {number} valorCOP
 * @param {number} trm  pesos por dólar
 * @returns {string} Ej.: "USD 80,71"
 */
export function formatearUSD(valorCOP, trm) {
  return formateadorUSD.format(valorCOP / trm);
}

/**
 * Lee el carrito guardado. Si no existe o está corrupto, devuelve [].
 * @returns {Array<{id:string, nombre:string, precio:number, cantidad:number}>}
 */
export function cargarCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) ?? '[]');
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

/**
 * Serializa y guarda el carrito (Algoritmo 2, paso 2).
 * @param {Array} carrito
 */
export function guardarCarrito(carrito) {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  } catch {
    // Modo privado o almacenamiento lleno: la app sigue funcionando en memoria.
  }
}
