
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./productos.controller');

const router = express.Router();

// Consultar productos: administrador y empleado
router.get(
    '/',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.listar
);

router.get(
    '/:id',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.obtener
);

// Administrar productos: solamente administrador
router.post(
    '/',
    verificarToken,
    autorizarRoles('administrador'),
    controller.crear
);

router.put(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.actualizar
);

router.delete(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.desactivar
);

module.exports = router;
