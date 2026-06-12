const Revision = require('../models/Revision');
const Anuncio = require('../models/Anuncio');

exports.index = async (req, res, next) => {
  try {
    const anuncios = await Anuncio.listarPendientesRevision();
    res.render('revision/index', {
      titulo: 'Revision Editorial',
      activeModule: 'revision',
      anuncios
    });
  } catch (error) {
    next(error);
  }
};

exports.revisar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { observacion } = req.body;
    await Revision.revisar(id, observacion || 'Revision ortografica completada');
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio marcado como revisado' };
    res.redirect('/revision');
  } catch (error) {
    if (error.message && error.message.includes('ya fue revisado')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio ya fue revisado anteriormente' };
      return res.redirect('/revision');
    }
    next(error);
  }
};