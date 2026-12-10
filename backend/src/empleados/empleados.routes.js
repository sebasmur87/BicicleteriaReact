
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./empleados.controller');

const router = express.Router();

// Consultar empleados.
router.get(
    '/',
    verificarToken,
    autorizarRoles('administrador'),
    controller.listar
);

// Registrar empleado.
router.post(
    '/',
    verificarToken,
    autorizarRoles('administrador'),
    controller.crear
);

// Actualizar empleado.
router.put(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.actualizar
);

// Activar o desactivar empleado.
router.patch(
    '/:id/estado',
    verificarToken,
    autorizarRoles('administrador'),
    controller.cambiarEstado
);

module.exports = router;
