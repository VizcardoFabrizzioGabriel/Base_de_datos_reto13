const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');
const { validarCrearCliente, validarEditarCliente, sanitizarEntrada } = require('../middleware/validaciones');

router.get('/', clienteController.listar);
router.get('/crear', clienteController.formCrear);
router.post('/crear', sanitizarEntrada, validarCrearCliente, clienteController.crear);
router.get('/editar/:id', clienteController.formEditar);
router.put('/editar/:id', sanitizarEntrada, validarEditarCliente, clienteController.actualizar);
router.delete('/eliminar/:id', clienteController.eliminar);
router.get('/buscar', sanitizarEntrada, clienteController.buscar);

module.exports = router;