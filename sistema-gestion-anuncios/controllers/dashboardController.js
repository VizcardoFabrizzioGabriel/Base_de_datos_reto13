const db = require('../config/database');

exports.index = async (req, res, next) => {
  try {
    const stats = {
      totalClientes: 0,
      totalAnuncios: 0,
      pendientesRevision: 0,
      aprobados: 0,
      rechazados: 0,
      programadosManana: 0
    };

    const resultClientes = await db.select('sp_contar_clientes_f');
    if (resultClientes.rows.length > 0) {
      stats.totalClientes = parseInt(resultClientes.rows[0].total) || 0;
    }

    const resultAnuncios = await db.select('sp_contar_anuncios_f');
    if (resultAnuncios.rows.length > 0) {
      stats.totalAnuncios = parseInt(resultAnuncios.rows[0].total) || 0;
    }

    const resultPendientes = await db.select('sp_contar_pendientes_revision_f');
    if (resultPendientes.rows.length > 0) {
      stats.pendientesRevision = parseInt(resultPendientes.rows[0].total) || 0;
    }

    const resultAprobados = await db.select('sp_contar_aprobados_f');
    if (resultAprobados.rows.length > 0) {
      stats.aprobados = parseInt(resultAprobados.rows[0].total) || 0;
    }

    const resultRechazados = await db.select('sp_contar_rechazados_f');
    if (resultRechazados.rows.length > 0) {
      stats.rechazados = parseInt(resultRechazados.rows[0].total) || 0;
    }

    const resultProgramados = await db.select('sp_contar_programados_manana_f');
    if (resultProgramados.rows.length > 0) {
      stats.programadosManana = parseInt(resultProgramados.rows[0].total) || 0;
    }

    res.render('dashboard/index', {
      titulo: 'Dashboard',
      activeModule: 'dashboard',
      stats
    });
  } catch (error) {
    next(error);
  }
};