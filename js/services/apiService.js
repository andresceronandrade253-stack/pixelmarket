/**
 * PixelMarket · Servicios web (intercambio de datos cliente ↔ servidor).
 *
 * 1. Catálogo: GET api/productos.json (servicio REST propio, JSON).
 *    Cuando exista un backend (Node/Express), solo cambia URL_PRODUCTOS.
 * 2. TRM: GET a la API abierta del Gobierno de Colombia (datos.gov.co, Socrata),
 *    conjunto "Tasa de Cambio Representativa del Mercado" (id 32sa-8pi3),
 *    publicado con datos de la Superintendencia Financiera.
 */

const URL_PRODUCTOS = 'api/productos.json';
const URL_TRM_BASE = 'https://www.datos.gov.co/resource/32sa-8pi3.json';

/**
 * Arma la consulta SoQL: la TRM más reciente cuya vigencia ya empezó hoy
 * (el Banco publica la del día siguiente por adelantado).
 */
function construirUrlTRM() {
  const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }); // AAAA-MM-DD
  const parametros = new URLSearchParams({
    $where: `vigenciadesde <= '${hoy}T00:00:00'`,
    $order: 'vigenciadesde DESC',
    $limit: '1',
  });
  return `${URL_TRM_BASE}?${parametros}`;
}
const CLAVE_CACHE_TRM = 'pixelmarket_trm_v2';
const TIEMPO_LIMITE_MS = 6000;

/**
 * fetch con tiempo límite (AbortController) y validación del código HTTP.
 * @param {string} url
 * @returns {Promise<any>} cuerpo JSON
 */
async function obtenerJSON(url) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIEMPO_LIMITE_MS);
  try {
    const respuesta = await fetch(url, {
      signal: controlador.signal,
      cache: 'no-cache', // revalida con el servidor: precios y stock siempre al día
      headers: { Accept: 'application/json' },
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status} en ${url}`);
    return await respuesta.json();
  } finally {
    clearTimeout(temporizador);
  }
}

/**
 * Descarga el catálogo y valida su estructura mínima.
 * @returns {Promise<Array>} productos
 */
export async function obtenerProductos() {
  const datos = await obtenerJSON(URL_PRODUCTOS);
  if (!Array.isArray(datos?.productos)) throw new Error('Respuesta de catálogo inválida');
  return datos.productos.filter(
    (p) => typeof p.id === 'string' && Number.isFinite(p.precio) && Number.isInteger(p.stock),
  );
}

/**
 * Consulta la TRM vigente (COP por 1 USD).
 * Se guarda en sessionStorage para no repetir la petición en cada recarga.
 * Si el servicio no responde, devuelve null y la tienda sigue funcionando.
 * @returns {Promise<{valor:number, fecha:string} | null>}
 */
export async function obtenerTRM() {
  try {
    const guardada = JSON.parse(sessionStorage.getItem(CLAVE_CACHE_TRM) ?? 'null');
    if (guardada) return guardada;
  } catch {
    /* caché ilegible: se consulta de nuevo */
  }

  try {
    const [registro] = await obtenerJSON(construirUrlTRM());
    const valor = Number(registro?.valor);
    if (!Number.isFinite(valor) || valor <= 0) return null;
    const trm = { valor, fecha: String(registro.vigenciadesde).slice(0, 10) };
    try {
      sessionStorage.setItem(CLAVE_CACHE_TRM, JSON.stringify(trm));
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
    return trm;
  } catch {
    return null;
  }
}
