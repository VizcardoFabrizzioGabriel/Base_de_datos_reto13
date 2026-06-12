const { Parser } = require('json2csv');
const ExcelJS = require('exceljs');

/**
 * Genera un archivo CSV a partir de datos
 * @param {Array} data - Array de objetos con los datos
 * @param {Array} fields - Array de objetos { label, value } para las columnas
 * @returns {String} Contenido CSV
 */
const generarCSV = (data, fields) => {
  const json2csvParser = new Parser({ fields });
  return json2csvParser.parse(data);
};

/**
 * Genera un archivo Excel a partir de datos
 * @param {Array} data - Array de objetos con los datos
 * @param {Array} columns - Array de objetos { header, key, width } para las columnas
 * @param {String} sheetName - Nombre de la hoja
 * @returns {Workbook} Workbook de ExcelJS
 */
const generarExcel = async (data, columns, sheetName = 'Reporte') => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  worksheet.columns = columns;

  data.forEach(row => {
    worksheet.addRow(row);
  });

  // Estilo del encabezado
  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF1E3A5F' }
  };
  worksheet.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };

  // Bordes para todas las celdas
  worksheet.eachRow((row) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
      };
    });
  });

  // Ajustar altura de filas
  worksheet.eachRow((row) => {
    row.height = 22;
  });

  return workbook;
};

/**
 * Campos estandar para exportacion de anuncios
 */
const camposAnuncios = [
  { label: 'ID Anuncio', value: 'id_anuncio' },
  { label: 'Cliente', value: 'nombre_razon_social' },
  { label: 'Documento', value: 'documento' },
  { label: 'Contenido', value: 'contenido' },
  { label: 'Fecha Registro', value: 'fecha_registro' },
  { label: 'Fecha Publicacion', value: 'fecha_publicacion' },
  { label: 'Cantidad Palabras', value: 'cantidad_palabras' },
  { label: 'Costo', value: 'costo' },
  { label: 'Estado Revision', value: 'estado_revision' },
  { label: 'Estado Aprobacion', value: 'estado_aprobacion' }
];

/**
 * Columnas estandar para exportacion Excel de anuncios
 */
const columnasExcelAnuncios = [
  { header: 'ID Anuncio', key: 'id_anuncio', width: 12 },
  { header: 'Cliente', key: 'nombre_razon_social', width: 30 },
  { header: 'Documento', key: 'documento', width: 15 },
  { header: 'Contenido', key: 'contenido', width: 50 },
  { header: 'Fecha Registro', key: 'fecha_registro', width: 15 },
  { header: 'Fecha Publicacion', key: 'fecha_publicacion', width: 15 },
  { header: 'Palabras', key: 'cantidad_palabras', width: 10 },
  { header: 'Costo', key: 'costo', width: 12 },
  { header: 'Estado Revision', key: 'estado_revision', width: 15 },
  { header: 'Estado Aprobacion', key: 'estado_aprobacion', width: 15 }
];

/**
 * Genera nombre de archivo con fecha
 * @param {String} prefijo - Prefijo del archivo
 * @param {String} extension - Extension sin punto
 * @returns {String} Nombre de archivo
 */
const generarNombreArchivo = (prefijo, extension) => {
  const fecha = new Date().toISOString().split('T')[0];
  return `${prefijo}_${fecha}.${extension}`;
};

module.exports = {
  generarCSV,
  generarExcel,
  camposAnuncios,
  columnasExcelAnuncios,
  generarNombreArchivo
};