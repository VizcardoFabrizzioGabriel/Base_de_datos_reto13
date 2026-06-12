/**
 * Formatea una fecha a formato local peruano
 * @param {Date|String} fecha - Fecha a formatear
 * @param {Object} opciones - Opciones de formato
 * @returns {String} Fecha formateada
 */
const formatearFecha = (fecha, opciones = {}) => {
  if (!fecha) return '-';
  
  const fechaObj = new Date(fecha);
  if (isNaN(fechaObj.getTime())) return '-';
  
  const defaultOptions = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...opciones
  };
  
  return fechaObj.toLocaleDateString('es-PE', defaultOptions);
};

/**
 * Formatea una fecha con nombre de mes completo
 * @param {Date|String} fecha - Fecha a formatear
 * @returns {String} Fecha formateada
 */
const formatearFechaLarga = (fecha) => {
  if (!fecha) return '-';
  
  const fechaObj = new Date(fecha);
  if (isNaN(fechaObj.getTime())) return '-';
  
  return fechaObj.toLocaleDateString('es-PE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Obtiene la fecha de manana en formato ISO (YYYY-MM-DD)
 * @returns {String} Fecha de manana
 */
const obtenerManana = () => {
  const manana = new Date();
  manana.setDate(manana.getDate() + 1);
  return manana.toISOString().split('T')[0];
};

/**
 * Obtiene la fecha actual en formato ISO (YYYY-MM-DD)
 * @returns {String} Fecha actual
 */
const obtenerHoy = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Valida si una fecha es igual o posterior a hoy
 * @param {String} fecha - Fecha en formato ISO
 * @returns {Boolean} true si es valida
 */
const esFechaValidaPublicacion = (fecha) => {
  if (!fecha) return false;
  
  const fechaPub = new Date(fecha);
  const hoy = new Date();
  
  hoy.setHours(0, 0, 0, 0);
  fechaPub.setHours(0, 0, 0, 0);
  
  return fechaPub >= hoy;
};

/**
 * Valida si una fecha es posterior a otra
 * @param {String} fechaInicio - Fecha inicial
 * @param {String} fechaFin - Fecha final
 * @returns {Boolean} true si fechaFin >= fechaInicio
 */
const esRangoFechaValido = (fechaInicio, fechaFin) => {
  if (!fechaInicio || !fechaFin) return false;
  
  const inicio = new Date(fechaInicio);
  const fin = new Date(fechaFin);
  
  inicio.setHours(0, 0, 0, 0);
  fin.setHours(0, 0, 0, 0);
  
  return fin >= inicio;
};

/**
 * Cuenta palabras en un texto
 * @param {String} texto - Texto a contar
 * @returns {Number} Cantidad de palabras
 */
const contarPalabras = (texto) => {
  if (!texto || typeof texto !== 'string') return 0;
  return texto.trim().split(/\s+/).filter(p => p.length > 0).length;
};

/**
 * Formatea un numero como moneda peruana
 * @param {Number} monto - Monto a formatear
 * @returns {String} Monto formateado
 */
const formatearMoneda = (monto) => {
  if (monto === null || monto === undefined) return 'S/ 0.00';
  return 'S/ ' + parseFloat(monto).toFixed(2);
};

module.exports = {
  formatearFecha,
  formatearFechaLarga,
  obtenerManana,
  obtenerHoy,
  esFechaValidaPublicacion,
  esRangoFechaValido,
  contarPalabras,
  formatearMoneda
};