const express = require('express');
const router = express.Router();
const programacionController = require('../controllers/programacionController');
const { validarProgramacion } = require('../middleware/validaciones');

router.get('/', programacionController.index);
router.post('/:id', validarProgramacion, programacionController.programar);

module.exports = router;