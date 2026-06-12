const { body, param, validationResult } = require('express-validator');

// Helper para manejar errores de validacion
const manejarErrores = (vista, modulo, datosExtra = {}) => {
  return (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      const erroresFormateados = errores.array().map(e => ({
        campo: e.path,
        mensaje: e.msg
      }));
      
      return res.render(vista, {
        titulo: datosExtra.titulo || 'Formulario',
        activeModule: modulo,
        errores: erroresFormateados,
        datos: req.body,
        ...datosExtra
      });
    }
    next();
  };
};

// ============================================
// VALIDACIONES DE CLIENTES
// ============================================

const validarCrearCliente = [
  body('nombre_razon_social')
    .trim()
    .notEmpty().withMessage('El nombre o razon social es obligatorio')
    .isLength({ min: 2, max: 200 }).withMessage('El nombre debe tener entre 2 y 200 caracteres')
    .matches(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.\-&]+$/).withMessage('El nombre contiene caracteres no permitidos'),

  body('documento')
    .trim()
    .notEmpty().withMessage('El numero de documento es obligatorio')
    .isLength({ min: 8, max: 20 }).withMessage('El documento debe tener entre 8 y 20 caracteres')
    .matches(/^[0-9]+$/).withMessage('El documento solo debe contener numeros'),

  body('telefono')
    .trim()
    .notEmpty().withMessage('El telefono es obligatorio')
    .isLength({ min: 7, max: 15 }).withMessage('El telefono debe tener entre 7 y 15 caracteres')
    .matches(/^[0-9\s\-\+]+$/).withMessage('El telefono contiene caracteres invalidos'),

  body('correo')
    .trim()
    .notEmpty().withMessage('El correo electronico es obligatorio')
    .isEmail().withMessage('El formato del correo electronico no es valido')
    .normalizeEmail()
    .isLength({ max: 100 }).withMessage('El correo no puede exceder 100 caracteres'),

  body('direccion')
    .trim()
    .optional({ checkFalsy: true })
    .isLength({ max: 300 }).withMessage('La direccion no puede exceder 300 caracteres'),

  manejarErrores('clientes/crear', 'clientes', { titulo: 'Nuevo Cliente' })
];

const validarEditarCliente = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de cliente invalido'),

  body('nombre_razon_social')
    .trim()
    .notEmpty().withMessage('El nombre o razon social es obligatorio')
    .isLength({ min: 2, max: 200 }).withMessage('El nombre debe tener entre 2 y 200 caracteres')
    .matches(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.\-&]+$/).withMessage('El nombre contiene caracteres no permitidos'),

  body('documento')
    .trim()
    .notEmpty().withMessage('El numero de documento es obligatorio')
    .isLength({ min: 8, max: 20 }).withMessage('El documento debe tener entre 8 y 20 caracteres')
    .matches(/^[0-9]+$/).withMessage('El documento solo debe contener numeros'),

  body('telefono')
    .trim()
    .notEmpty().withMessage('El telefono es obligatorio')
    .isLength({ min: 7, max: 15 }).withMessage('El telefono debe tener entre 7 y 15 caracteres')
    .matches(/^[0-9\s\-\+]+$/).withMessage('El telefono contiene caracteres invalidos'),

  body('correo')
    .trim()
    .notEmpty().withMessage('El correo electronico es obligatorio')
    .isEmail().withMessage('El formato del correo electronico no es valido')
    .normalizeEmail()
    .isLength({ max: 100 }).withMessage('El correo no puede exceder 100 caracteres'),

  body('direccion')
    .trim()
    .optional({ checkFalsy: true })
    .isLength({ max: 300 }).withMessage('La direccion no puede exceder 300 caracteres'),

  manejarErrores('clientes/editar', 'clientes', { titulo: 'Editar Cliente' })
];

// ============================================
// VALIDACIONES DE ANUNCIOS
// ============================================

const validarCrearAnuncio = [
  body('id_cliente')
    .notEmpty().withMessage('Debe seleccionar un cliente')
    .isInt({ min: 1 }).withMessage('El cliente seleccionado no es valido'),

  body('contenido')
    .trim()
    .notEmpty().withMessage('El contenido del anuncio es obligatorio')
    .isLength({ min: 5, max: 500 }).withMessage('El contenido debe tener entre 5 y 500 caracteres')
    .custom((value) => {
      const palabras = value.trim().split(/\s+/).filter(p => p.length > 0);
      if (palabras.length > 25) {
        throw new Error(`El anuncio no puede superar las 25 palabras (tiene ${palabras.length})`);
      }
      return true;
    }),

  body('fecha_publicacion')
    .notEmpty().withMessage('La fecha de publicacion es obligatoria')
    .isISO8601().withMessage('El formato de fecha no es valido')
    .custom((value) => {
      const fechaPub = new Date(value);
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      fechaPub.setHours(0, 0, 0, 0);
      if (fechaPub < hoy) {
        throw new Error('La fecha de publicacion debe ser igual o posterior a hoy');
      }
      return true;
    }),

  body('costo')
    .notEmpty().withMessage('El costo es obligatorio')
    .isFloat({ min: 0 }).withMessage('El costo debe ser un numero positivo')
    .isDecimal({ decimal_digits: '0,2' }).withMessage('El costo debe tener maximo 2 decimales'),

  manejarErrores('anuncios/crear', 'anuncios', { titulo: 'Nuevo Anuncio' })
];

const validarEditarAnuncio = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de anuncio invalido'),

  body('contenido')
    .trim()
    .notEmpty().withMessage('El contenido del anuncio es obligatorio')
    .isLength({ min: 5, max: 500 }).withMessage('El contenido debe tener entre 5 y 500 caracteres')
    .custom((value) => {
      const palabras = value.trim().split(/\s+/).filter(p => p.length > 0);
      if (palabras.length > 25) {
        throw new Error(`El anuncio no puede superar las 25 palabras (tiene ${palabras.length})`);
      }
      return true;
    }),

  body('fecha_publicacion')
    .notEmpty().withMessage('La fecha de publicacion es obligatoria')
    .isISO8601().withMessage('El formato de fecha no es valido')
    .custom((value) => {
      const fechaPub = new Date(value);
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      fechaPub.setHours(0, 0, 0, 0);
      if (fechaPub < hoy) {
        throw new Error('La fecha de publicacion debe ser igual o posterior a hoy');
      }
      return true;
    }),

  body('costo')
    .notEmpty().withMessage('El costo es obligatorio')
    .isFloat({ min: 0 }).withMessage('El costo debe ser un numero positivo')
    .isDecimal({ decimal_digits: '0,2' }).withMessage('El costo debe tener maximo 2 decimales'),

  manejarErrores('anuncios/editar', 'anuncios', { titulo: 'Editar Anuncio' })
];

// ============================================
// VALIDACIONES DE REVISION
// ============================================

const validarRevision = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de anuncio invalido'),

  body('observacion')
    .trim()
    .optional({ checkFalsy: true })
    .isLength({ max: 500 }).withMessage('La observacion no puede exceder 500 caracteres'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('/revision');
    }
    next();
  }
];

// ============================================
// VALIDACIONES DE APROBACION
// ============================================

const validarAprobacion = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de anuncio invalido'),

  body('observacion')
    .trim()
    .optional({ checkFalsy: true })
    .isLength({ max: 500 }).withMessage('La observacion no puede exceder 500 caracteres'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('/aprobacion');
    }
    next();
  }
];

const validarRechazo = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de anuncio invalido'),

  body('observacion')
    .trim()
    .notEmpty().withMessage('Debe indicar el motivo del rechazo')
    .isLength({ min: 5, max: 500 }).withMessage('El motivo debe tener entre 5 y 500 caracteres'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('/aprobacion');
    }
    next();
  }
];

// ============================================
// VALIDACIONES DE PROGRAMACION
// ============================================

const validarProgramacion = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID de anuncio invalido'),

  body('fecha_publicacion')
    .notEmpty().withMessage('La fecha de publicacion es obligatoria')
    .isISO8601().withMessage('El formato de fecha no es valido')
    .custom((value) => {
      const fechaPub = new Date(value);
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      fechaPub.setHours(0, 0, 0, 0);
      if (fechaPub < hoy) {
        throw new Error('La fecha de publicacion debe ser igual o posterior a hoy');
      }
      return true;
    }),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('/programacion');
    }
    next();
  }
];

// ============================================
// VALIDACIONES DE REPORTES
// ============================================

const validarReportePorFecha = [
  body('fecha')
    .notEmpty().withMessage('Debe seleccionar una fecha')
    .isISO8601().withMessage('El formato de fecha no es valido'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('/reportes');
    }
    next();
  }
];

// ============================================
// VALIDACIONES DE BUSQUEDA
// ============================================

const validarBusqueda = [
  body('q')
    .trim()
    .notEmpty().withMessage('Debe ingresar un termino de busqueda')
    .isLength({ min: 2, max: 100 }).withMessage('La busqueda debe tener entre 2 y 100 caracteres')
    .matches(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.\-]+$/).withMessage('La busqueda contiene caracteres no permitidos'),

  (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      req.session.error = { tipo: 'error', texto: errores.array()[0].msg };
      return res.redirect('back');
    }
    next();
  }
];

// ============================================
// MIDDLEWARE DE SANITIZACION
// ============================================

const sanitizarEntrada = (req, res, next) => {
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key].trim();
      }
    });
  }
  next();
};

// ============================================
// MIDDLEWARE DE LOG DE PETICIONES
// ============================================

const logPeticiones = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const metodo = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${metodo} ${url} - IP: ${ip}`);
  next();
};

module.exports = {
  validarCrearCliente,
  validarEditarCliente,
  validarCrearAnuncio,
  validarEditarAnuncio,
  validarRevision,
  validarAprobacion,
  validarRechazo,
  validarProgramacion,
  validarReportePorFecha,
  validarBusqueda,
  sanitizarEntrada,
  logPeticiones
};