
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./proveedores.controller');

const router = express.Router();

router.use(verificarToken, autorizarRoles('administrador'));

// Consultar todos los proveedores para la administración
router.get('/administracion', controller.listarAdministracion);

// Consultar solamente proveedores activos
router.get('/', controller.listar);

router.get('/:id', controller.obtener);
router.post('/', controller.crear);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.desactivar);

// Reactivar proveedor desactivado
router.patch('/:id/reactivar', controller.reactivar);

module.exports = router;
