
const express = require('express');
const router = express.Router();

const controller = require('./detalleVenta.controller');

const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');

router.use(verificarToken);
router.use(autorizarRoles('administrador'));

// Consultar todos los detalles
router.get('/', controller.listarTodos);

// Consultar detalles de una venta específica
router.get('/venta/:id', controller.listarPorVenta);

module.exports = router;
