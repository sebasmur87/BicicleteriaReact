
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./servicios.controller');

const router = express.Router();

// Consultar todos los servicios: solamente administrador
router.get(
    '/administracion',
    verificarToken,
    autorizarRoles('administrador'),
    controller.listarAdministracion
);

// Consultar servicios activos: administrador y empleado
router.get(
    '/',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.listar
);

// Consultar un servicio
router.get(
    '/:id',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.obtener
);

// Registrar servicio: solamente administrador
router.post(
    '/',
    verificarToken,
    autorizarRoles('administrador'),
    controller.crear
);

// Editar servicio: solamente administrador
router.put(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.actualizar
);

// Desactivar servicio: solamente administrador
router.delete(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.desactivar
);

// Reactivar servicio: solamente administrador
router.patch(
    '/:id/reactivar',
    verificarToken,
    autorizarRoles('administrador'),
    controller.reactivar
);

module.exports = router;
