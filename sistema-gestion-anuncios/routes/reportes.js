const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { validarReportePorFecha } = require('../middleware/validaciones');

router.get('/', reporteController.index);
router.get('/por-fecha', validarReportePorFecha, reporteController.porFecha);
router.get('/dia-siguiente', reporteController.diaSiguiente);
router.get('/exportar/csv', reporteController.exportarCSV);
router.get('/exportar/excel', reporteController.exportarExcel);
router.get('/exportar/pdf', reporteController.exportarPDF);

module.exports = router;