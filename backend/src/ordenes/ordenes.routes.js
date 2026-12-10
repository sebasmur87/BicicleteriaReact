
const express = require('express');
const router = express.Router();

const controller = require('./ordenes.controller');

const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');

router.use(verificarToken);

// =====================================
// RUTAS PARA CLIENTES
// =====================================

// Consultar servicios disponibles
router.get(
    '/servicios',
    autorizarRoles('cliente'),
    controller.listarServiciosCliente
);

// Consultar únicamente sus propias órdenes
router.get(
    '/mis-ordenes',
    autorizarRoles('cliente'),
    controller.listarMisOrdenes
);

// Agendar un servicio
router.post(
    '/cliente',
    autorizarRoles('cliente'),
    controller.crearSolicitudCliente
);

// =====================================
// RUTAS PARA ADMINISTRADOR Y EMPLEADO
// =====================================

// Obtener opciones para formularios
router.get(
    '/opciones',
    autorizarRoles('administrador', 'empleado'),
    controller.obtenerOpciones
);

// Consultar todas las órdenes
router.get(
    '/',
    autorizarRoles('administrador', 'empleado'),
    controller.listar
);

// Registrar una orden
router.post(
    '/',
    autorizarRoles('administrador', 'empleado'),
    controller.crear
);

// Actualizar una orden
router.put(
    '/:id',
    autorizarRoles('administrador', 'empleado'),
    controller.actualizar
);

// Activar o desactivar una orden
router.patch(
    '/:id/estado',
    autorizarRoles('administrador', 'empleado'),
    controller.cambiarEstado
);

module.exports = router;
