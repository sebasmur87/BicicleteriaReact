
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./clientes.controller');

const router = express.Router();

// Todas las operaciones de este módulo son exclusivas del administrador
router.use(verificarToken, autorizarRoles('administrador'));

// Consultar todos los clientes, incluidos los inactivos
router.get('/administracion', controller.listarAdministracion);

// Consultar solamente clientes activos
router.get('/', controller.listar);

router.get('/:id', controller.obtener);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.desactivar);

// Reactivar cliente
router.patch('/:id/reactivar', controller.reactivar);

module.exports = router;
