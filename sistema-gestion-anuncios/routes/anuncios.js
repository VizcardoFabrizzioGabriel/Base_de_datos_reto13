const express = require('express');
const router = express.Router();
const anuncioController = require('../controllers/anuncioController');
const { validarCrearAnuncio, validarEditarAnuncio, sanitizarEntrada } = require('../middleware/validaciones');

router.get('/', anuncioController.listar);
router.get('/crear', anuncioController.formCrear);
router.post('/crear', sanitizarEntrada, validarCrearAnuncio, anuncioController.crear);
router.get('/editar/:id', anuncioController.formEditar);
router.put('/editar/:id', sanitizarEntrada, validarEditarAnuncio, anuncioController.actualizar);
router.delete('/eliminar/:id', anuncioController.eliminar);
router.get('/buscar', sanitizarEntrada, anuncioController.buscar);

module.exports = router;