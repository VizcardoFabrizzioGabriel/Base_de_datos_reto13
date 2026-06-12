const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const session = require('express-session');
const methodOverride = require('method-override');

const app = express();

// Configuracion del motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Middleware global
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Configuracion de sesion
app.use(session({
  secret: process.env.SESSION_SECRET || 'clave_secreta_diario_informador',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: parseInt(process.env.SESSION_MAX_AGE) || 86400000
  }
}));

// Variables globales para vistas - USUARIO POR DEFECTO
app.use((req, res, next) => {
  res.locals.mensaje = req.session.mensaje || null;
  res.locals.error = req.session.error || null;
  res.locals.usuario = {
    nombre: 'Administrador',
    rol: 'administrador',
    iniciales: 'AD'
  };
  delete req.session.mensaje;
  delete req.session.error;
  next();
});

// Rutas del sistema
app.use('/', require('./routes/index'));
app.use('/clientes', require('./routes/clientes'));
app.use('/anuncios', require('./routes/anuncios'));
app.use('/revision', require('./routes/revision'));
app.use('/aprobacion', require('./routes/aprobacion'));
app.use('/programacion', require('./routes/programacion'));
app.use('/reportes', require('./routes/reportes'));

// Error 404
app.use((req, res) => {
  res.status(404).render('error/404', { 
    titulo: 'Pagina no encontrada',
    activeModule: ''
  });
});

// Manejo de errores global
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

module.exports = app;