
const Reporte = require('../models/Reporte');

exports.index = (req, res) => {
  res.render('reportes/index', {
    titulo: 'Reportes',
    activeModule: 'reportes',
    resultados: null,
    fecha: null
  });
};

exports.porFecha = async (req, res, next) => {
  try {
    const { fecha } = req.query;
    if (!fecha) {
      req.session.error = { tipo: 'error', texto: 'Debe seleccionar una fecha' };
      return res.redirect('/reportes');
    }
    const resultados = await Reporte.porFecha(fecha);
    res.render('reportes/index', {
      titulo: 'Reportes',
      activeModule: 'reportes',
      resultados,
      fecha
    });
  } catch (error) {
    next(error);
  }
};

exports.diaSiguiente = async (req, res, next) => {
  try {
    const resultados = await Reporte.diaSiguiente();
    res.render('reportes/index', {
      titulo: 'Reportes - Dia Siguiente',
      activeModule: 'reportes',
      resultados,
      fecha: 'manana',
      vista: 'diaSiguiente'
    });
  } catch (error) {
    next(error);
  }
};

exports.exportarCSV = async (req, res, next) => {
  try {
    const { tipo, fecha } = req.query;
    let data = [];
    
    if (tipo === 'fecha' && fecha) {
      data = await Reporte.porFecha(fecha);
    } else {
      data = await Reporte.diaSiguiente();
    }
    
    // Generar CSV manualmente sin json2csv
    const headers = ['ID Anuncio', 'Cliente', 'Documento', 'Contenido', 'Fecha Registro', 'Fecha Publicacion', 'Palabras', 'Costo', 'Estado Revision', 'Estado Aprobacion'];
    
    let csv = headers.join(',') + '\n';
    
    data.forEach(row => {
      const fila = [
        row.id_anuncio,
        '"' + (row.nombre_razon_social || '').replace(/"/g, '""') + '"',
        '"' + (row.documento || '').replace(/"/g, '""') + '"',
        '"' + (row.contenido || '').replace(/"/g, '""') + '"',
        row.fecha_registro || '',
        row.fecha_publicacion || '',
        row.cantidad_palabras,
        row.costo,
        row.estado_revision || '',
        row.estado_aprobacion || ''
      ];
      csv += fila.join(',') + '\n';
    });
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=reporte_' + (tipo || 'dia_siguiente') + '_' + new Date().toISOString().split('T')[0] + '.csv');
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

exports.exportarExcel = async (req, res, next) => {
  try {
    req.session.error = { tipo: 'error', texto: 'Exportacion Excel no disponible temporalmente' };
    res.redirect('/reportes');
  } catch (error) {
    next(error);
  }
};

exports.exportarPDF = async (req, res, next) => {
  try {
    req.session.error = { tipo: 'error', texto: 'Exportacion PDF no disponible temporalmente' };
    res.redirect('/reportes');
  } catch (error) {
    next(error);
  }
};
