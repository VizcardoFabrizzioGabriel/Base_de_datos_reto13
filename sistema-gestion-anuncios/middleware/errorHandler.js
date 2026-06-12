const errorHandler = (err, req, res, next) => {
  console.error('Error capturado:', err);

  let statusCode = err.statusCode || 500;
  let mensaje = err.message || 'Ocurrio un error inesperado en el sistema';

  // Errores de PostgreSQL
  if (err.code) {
    switch (err.code) {
      case '23505': // unique_violation
        if (err.constraint && err.constraint.includes('documento')) {
          statusCode = 400;
          mensaje = 'El documento ya esta registrado en el sistema';
        } else if (err.constraint && err.constraint.includes('correo')) {
          statusCode = 400;
          mensaje = 'El correo electronico ya esta registrado';
        } else {
          statusCode = 400;
          mensaje = 'Ya existe un registro con esos datos unicos';
        }
        break;

      case '23503': // foreign_key_violation
        statusCode = 400;
        mensaje = 'No se puede eliminar el registro porque tiene dependencias asociadas';
        break;

      case '23514': // check_violation
        statusCode = 400;
        mensaje = 'Los datos no cumplen con las restricciones del sistema';
        break;

      case 'P0001': // raise_exception de procedimientos
        statusCode = 400;
        mensaje = err.message || 'Error de validacion en la operacion';
        break;

      case 'P0002': // no_data_found
        statusCode = 404;
        mensaje = 'El registro solicitado no existe';
        break;

      case '42703': // undefined_column
        statusCode = 500;
        mensaje = 'Error interno del sistema';
        break;

      case '28P01': // invalid_password
        statusCode = 500;
        mensaje = 'Error de autenticacion con la base de datos';
        break;

      case 'ECONNREFUSED':
        statusCode = 500;
        mensaje = 'No se pudo conectar con la base de datos';
        break;

      default:
        if (err.code.startsWith('P')) {
          statusCode = 400;
          mensaje = err.message || 'Error en la operacion de base de datos';
        }
    }
  }

  // Errores de validacion de express-validator
  if (err.array && typeof err.array === 'function') {
    statusCode = 422;
    mensaje = 'Datos de entrada invalidos';
  }

  // Respuesta segun tipo de peticion
  if (req.xhr || req.headers.accept.indexOf('json') > -1) {
    return res.status(statusCode).json({
      exito: false,
      mensaje: mensaje,
      codigo: err.code || 'ERROR_GENERAL'
    });
  }

  // Renderizar vista de error
  const vistaError = statusCode === 404 ? 'error/404' : 'error/500';
  
  res.status(statusCode).render(vistaError, {
    titulo: statusCode === 404 ? 'Pagina no encontrada' : 'Error del sistema',
    mensaje: process.env.NODE_ENV === 'development' ? err.message : mensaje,
    codigo: statusCode,
    activeModule: ''
  });
};

module.exports = errorHandler;