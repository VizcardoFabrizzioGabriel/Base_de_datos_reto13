const Cliente = require('../models/Cliente');

exports.listar = async (req, res, next) => {
  try {
    const clientes = await Cliente.listar();
    res.render('clientes/listar', {
      titulo: 'Clientes',
      activeModule: 'clientes',
      clientes
    });
  } catch (error) {
    next(error);
  }
};

exports.formCrear = (req, res) => {
  res.render('clientes/crear', {
    titulo: 'Nuevo Cliente',
    activeModule: 'clientes',
    errores: null,
    datos: {}
  });
};

exports.crear = async (req, res, next) => {
  try {
    const { nombre_razon_social, documento, telefono, correo, direccion } = req.body;
    await Cliente.crear({
      nombre_razon_social,
      documento,
      telefono,
      correo,
      direccion
    });
    req.session.mensaje = { tipo: 'success', texto: 'Cliente registrado correctamente' };
    res.redirect('/clientes');
  } catch (error) {
    if (error.message && error.message.includes('documento')) {
      req.session.error = { tipo: 'error', texto: 'El documento ya esta registrado' };
      return res.redirect('/clientes/crear');
    }
    if (error.message && error.message.includes('correo')) {
      req.session.error = { tipo: 'error', texto: 'El correo ya esta registrado' };
      return res.redirect('/clientes/crear');
    }
    next(error);
  }
};

exports.formEditar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const clientes = await Cliente.buscarPorId(id);
    if (clientes.length === 0) {
      req.session.error = { tipo: 'error', texto: 'Cliente no encontrado' };
      return res.redirect('/clientes');
    }
    res.render('clientes/editar', {
      titulo: 'Editar Cliente',
      activeModule: 'clientes',
      cliente: clientes[0],
      errores: null
    });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre_razon_social, documento, telefono, correo, direccion } = req.body;
    await Cliente.actualizar(id, {
      nombre_razon_social,
      documento,
      telefono,
      correo,
      direccion
    });
    req.session.mensaje = { tipo: 'success', texto: 'Cliente actualizado correctamente' };
    res.redirect('/clientes');
  } catch (error) {
    if (error.message && error.message.includes('documento')) {
      req.session.error = { tipo: 'error', texto: 'El documento ya esta registrado por otro cliente' };
      return res.redirect(`/clientes/editar/${req.params.id}`);
    }
    if (error.message && error.message.includes('correo')) {
      req.session.error = { tipo: 'error', texto: 'El correo ya esta registrado por otro cliente' };
      return res.redirect(`/clientes/editar/${req.params.id}`);
    }
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Cliente.eliminar(id);
    req.session.mensaje = { tipo: 'success', texto: 'Cliente eliminado correctamente' };
    res.redirect('/clientes');
  } catch (error) {
    if (error.message && error.message.includes('anuncios')) {
      req.session.error = { tipo: 'error', texto: 'No se puede eliminar el cliente porque tiene anuncios asociados' };
      return res.redirect('/clientes');
    }
    next(error);
  }
};

exports.buscar = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      return res.redirect('/clientes');
    }
    const clientes = await Cliente.buscar(q.trim());
    res.render('clientes/listar', {
      titulo: 'Resultados de Busqueda',
      activeModule: 'clientes',
      clientes,
      busqueda: q.trim()
    });
  } catch (error) {
    next(error);
  }
};