// Middleware de autenticacion basico
// En una implementacion real, esto verificaria JWT o sesiones de usuario

const requiereLogin = (req, res, next) => {
  // Por ahora, el sistema opera sin autenticacion de usuarios
  // Se puede activar cuando se implemente el modulo de usuarios
  next();
};

const requiereRol = (rolesPermitidos) => {
  return (req, res, next) => {
    // Por ahora, permite todos los roles
    // Implementar verificacion de rol cuando exista tabla de usuarios
    next();
  };
};

// Middleware para establecer el rol del usuario en la vista
// Esto permite que el sidebar muestre u oculte opciones segun el rol
const establecerContextoUsuario = (req, res, next) => {
  // Valores por defecto - en produccion vendrian de la sesion
  res.locals.usuario = {
    nombre: 'Administrador',
    rol: 'administrador',
    iniciales: 'AD'
  };
  next();
};

module.exports = {
  requiereLogin,
  requiereRol,
  establecerContextoUsuario
};