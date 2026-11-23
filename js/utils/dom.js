/**
 * PixelMarket · Utilidades DOM.
 * Construye nodos con createElement en lugar de innerHTML para evitar
 * inyección de HTML (XSS) cuando los datos lleguen de una API.
 */

/**
 * Crea un elemento con atributos e hijos.
 * @param {string} etiqueta  Nombre de la etiqueta HTML.
 * @param {Object} [atributos]  `class`, `text`, `dataset`, `on<evento>` o cualquier atributo.
 * @param {Array<Node|string|null|false>} [hijos]
 * @returns {HTMLElement}
 */
export function crear(etiqueta, atributos = {}, hijos = []) {
  const nodo = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(atributos)) {
    if (valor === null || valor === undefined || valor === false) continue;
    if (clave === 'class') nodo.className = valor;
    else if (clave === 'text') nodo.textContent = valor;
    else if (clave === 'dataset') Object.assign(nodo.dataset, valor);
    else if (clave.startsWith('on') && typeof valor === 'function') {
      nodo.addEventListener(clave.slice(2).toLowerCase(), valor);
    } else if (valor === true) nodo.setAttribute(clave, '');
    else nodo.setAttribute(clave, String(valor));
  }
  for (const hijo of hijos) {
    if (hijo === null || hijo === undefined || hijo === false) continue;
    nodo.append(hijo);
  }
  return nodo;
}

/**
 * Normaliza texto para búsquedas: minúsculas, sin tildes y sin espacios extremos.
 * "  Audífonos " → "audifonos"
 * @param {string} texto
 * @returns {string}
 */
export function normalizar(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}
