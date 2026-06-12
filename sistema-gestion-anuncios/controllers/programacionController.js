const Programacion = require('../models/Programacion');
const Anuncio = require('../models/Anuncio');

exports.index = async (req, res, next) => {
  try {
    const anuncios = await Anuncio.listarAprobadosSinProgramar();
    res.render('programacion/index', {
      titulo: 'Programacion de Publicaciones',
      activeModule: 'programacion',
      anuncios
    });
  } catch (error) {
    next(error);
  }
};

exports.programar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { fecha_publicacion } = req.body;
    await Programacion.programar(id, fecha_publicacion);
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio programado para publicacion' };
    res.redirect('/programacion');
  } catch (error) {
    if (error.message && error.message.includes('no esta aprobado')) {
      req.session.error = { tipo: 'error', texto: 'Solo anuncios aprobados pueden programarse' };
      return res.redirect('/programacion');
    }
    if (error.message && error.message.includes('rechazado')) {
      req.session.error = { tipo: 'error', texto: 'Un anuncio rechazado no puede programarse' };
      return res.redirect('/programacion');
    }
    if (error.message && error.message.includes('fecha')) {
      req.session.error = { tipo: 'error', texto: 'La fecha de publicacion debe ser igual o posterior a hoy' };
      return res.redirect('/programacion');
    }
    next(error);
  }
};