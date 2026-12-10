
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./productos.controller');

const router = express.Router();

// Consultar productos activos: administrador y empleado
router.get(
    '/',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.listar
);

// Consultar activos e inactivos: solamente administrador
router.get(
    '/administracion',
    verificarToken,
    autorizarRoles('administrador'),
    controller.listarAdministracion
);
// Consultar catálogo público sin iniciar sesión
router.get('/catalogo', controller.listarCatalogo);

// Consultar producto por ID
router.get(
    '/:id',
    verificarToken,
    autorizarRoles('administrador', 'empleado'),
    controller.obtener
);

// Registrar producto
router.post(
    '/',
    verificarToken,
    autorizarRoles('administrador'),
    controller.crear
);

// Actualizar producto
router.put(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.actualizar
);

// Desactivar producto
router.delete(
    '/:id',
    verificarToken,
    autorizarRoles('administrador'),
    controller.desactivar
);

// Reactivar producto
router.patch(
    '/:id/reactivar',
    verificarToken,
    autorizarRoles('administrador'),
    controller.reactivar
);

module.exports = router;
