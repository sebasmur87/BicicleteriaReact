
const express = require('express');
const verificarToken = require('../middlewares/verificarToken');
const autorizarRoles = require('../middlewares/autorizarRoles');
const controller = require('./categorias.controller');

const router = express.Router();


router.use(
    verificarToken,
    autorizarRoles('administrador')
);


router.get('/', controller.listar);


router.get('/administracion', controller.listarAdministracion);


router.get('/:id', controller.obtener);


router.post('/', controller.crear);

router.put('/:id', controller.actualizar);


router.delete('/:id', controller.desactivar);


router.patch('/:id/reactivar', controller.reactivar);

module.exports = router;
