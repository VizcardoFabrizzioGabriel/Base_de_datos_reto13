const express = require('express');
const router = express.Router();
const aprobacionController = require('../controllers/aprobacionController');
const { validarAprobacion, validarRechazo } = require('../middleware/validaciones');

router.get('/', aprobacionController.index);
router.post('/aprobar/:id', validarAprobacion, aprobacionController.aprobar);
router.post('/rechazar/:id', validarRechazo, aprobacionController.rechazar);

module.exports = router;