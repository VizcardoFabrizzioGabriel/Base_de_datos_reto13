const Anuncio = require('../models/Anuncio');
const Cliente = require('../models/Cliente');

exports.listar = async (req, res, next) => {
  try {
    const anuncios = await Anuncio.listar();
    res.render('anuncios/listar', {
      titulo: 'Anuncios',
      activeModule: 'anuncios',
      anuncios
    });
  } catch (error) {
    next(error);
  }
};

exports.formCrear = async (req, res, next) => {
  try {
    const clientes = await Cliente.listar();
    res.render('anuncios/crear', {
      titulo: 'Nuevo Anuncio',
      activeModule: 'anuncios',
      clientes,
      errores: null,
      datos: {}
    });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const { id_cliente, contenido, fecha_publicacion, costo } = req.body;
    await Anuncio.crear({
      id_cliente,
      contenido,
      fecha_publicacion,
      costo
    });
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio registrado correctamente' };
    res.redirect('/anuncios');
  } catch (error) {
    if (error.message && error.message.includes('25 palabras')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio no puede superar las 25 palabras' };
      return res.redirect('/anuncios/crear');
    }
    if (error.message && error.message.includes('fecha')) {
      req.session.error = { tipo: 'error', texto: 'La fecha de publicacion debe ser igual o posterior a la fecha de registro' };
      return res.redirect('/anuncios/crear');
    }
    if (error.message && error.message.includes('cliente')) {
      req.session.error = { tipo: 'error', texto: 'El cliente seleccionado no existe' };
      return res.redirect('/anuncios/crear');
    }
    next(error);
  }
};

exports.formEditar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const anuncios = await Anuncio.buscarPorId(id);
    if (anuncios.length === 0) {
      req.session.error = { tipo: 'error', texto: 'Anuncio no encontrado' };
      return res.redirect('/anuncios');
    }
    const clientes = await Cliente.listar();
    res.render('anuncios/editar', {
      titulo: 'Editar Anuncio',
      activeModule: 'anuncios',
      anuncio: anuncios[0],
      clientes,
      errores: null
    });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { contenido, fecha_publicacion, costo } = req.body;
    await Anuncio.actualizar(id, {
      contenido,
      fecha_publicacion,
      costo
    });
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio actualizado correctamente' };
    res.redirect('/anuncios');
  } catch (error) {
    if (error.message && error.message.includes('25 palabras')) {
      req.session.error = { tipo: 'error', texto: 'El anuncio no puede superar las 25 palabras' };
      return res.redirect(`/anuncios/editar/${req.params.id}`);
    }
    if (error.message && error.message.includes('fecha')) {
      req.session.error = { tipo: 'error', texto: 'La fecha de publicacion debe ser igual o posterior a la fecha de registro' };
      return res.redirect(`/anuncios/editar/${req.params.id}`);
    }
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Anuncio.eliminar(id);
    req.session.mensaje = { tipo: 'success', texto: 'Anuncio eliminado correctamente' };
    res.redirect('/anuncios');
  } catch (error) {
    next(error);
  }
};

exports.buscar = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      return res.redirect('/anuncios');
    }
    const anuncios = await Anuncio.buscar(q.trim());
    res.render('anuncios/listar', {
      titulo: 'Resultados de Busqueda',
      activeModule: 'anuncios',
      anuncios,
      busqueda: q.trim()
    });
  } catch (error) {
    next(error);
  }
};