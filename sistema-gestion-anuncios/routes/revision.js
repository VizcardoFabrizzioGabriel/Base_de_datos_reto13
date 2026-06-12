const express = require('express');
const router = express.Router();
const revisionController = require('../controllers/revisionController');
const { validarRevision } = require('../middleware/validaciones');

router.get('/', revisionController.index);
router.post('/:id', validarRevision, revisionController.revisar);

module.exports = router;