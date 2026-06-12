const Aprobacion = require('../models/Aprobacion');
const Anuncio = require('../models/Anuncio');

exports.index = async (req, res, next) => {
  try {
    const anuncios = await Anuncio.listarRevisados();
    res.render('aprobacion/index', {
      titulo: 'Aprobaciones',
      activeModule: 'aprobacion',
      anuncios
    });
  } catch (error) {
    next(error);
  }
};

exports.aprobar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { observacion } = req.body;
    await Aprobacion.aprobar(id, observacion || 'Anuncio aprobado para publicacion');
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio aprobado correctamente' };
    res.redirect('/aprobacion');
  } catch (error) {
    if (error.message && error.message.includes('no ha sido revisado')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio debe ser revisado antes de aprobarse' };
      return res.redirect('/aprobacion');
    }
    if (error.message && error.message.includes('ya esta aprobado')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio ya fue aprobado anteriormente' };
      return res.redirect('/aprobacion');
    }
    next(error);
  }
};

exports.rechazar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { observacion } = req.body;
    if (!observacion || observacion.trim() === '') {
      req.session.error = { tipo: 'error', texto: 'Debe indicar el motivo del rechazo' };
      return res.redirect('/aprobacion');
    }
    await Aprobacion.rechazar(id, observacion);
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio rechazado' };
    res.redirect('/aprobacion');
  } catch (error) {
    if (error.message && error.message.includes('ya esta rechazado')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio ya fue rechazado anteriormente' };
      return res.redirect('/aprobacion');
    }
    next(error);
  }
};