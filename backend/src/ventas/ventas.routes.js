const express = require('express');
const router = express.Router();

const controller = require('./ventas.controller');

const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');

router.use(verificarToken);

// Comprar desde el catálogo: solamente clientes
router.post(
    '/comprar',
    autorizarRoles('cliente'),
    controller.comprar
);

// Desde aquí solamente administrador y empleado
router.use(autorizarRoles('administrador', 'empleado'));

router.get('/', controller.listar);

router.get('/clientes', controller.listarClientes);

router.patch('/:id/estado', controller.actualizarEstado);

router.patch('/:id/activo', controller.cambiarActivo);

module.exports = router;