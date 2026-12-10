
const { z } = require('zod');
const repository = require('./servicios.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(50),
    descripcion: z.string().trim().min(1).max(255),
    precio: z.number().positive().finite().max(99999999.99),
    tiempo_estimado: z.string().trim().min(1).max(50),
    estado: z.enum(['Disponible', 'No Disponible'])
}).strict();

// Validar ID
function validarId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
            mensaje: 'ID inválido'
        });

        return null;
    }

    return id;
}

// Validar datos del servicio
function validarDatos(req, res) {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: 'Datos del servicio inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });

        return null;
    }

    return resultado.data;
}

// Listar servicios activos
async function listar(req, res, next) {
    try {
        res.json({
            servicios: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

// Listar todos los servicios para administración
async function listarAdministracion(req, res, next) {
    try {
        res.json({
            servicios: await repository.listarAdministracion()
        });
    } catch (error) {
        next(error);
    }
}

// Consultar servicio por ID
async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const servicio = await repository.buscarPorId(id);

        if (!servicio) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.json({ servicio });
    } catch (error) {
        next(error);
    }
}

// Crear servicio
async function crear(req, res, next) {
    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        res.status(201).json({
            mensaje: 'Servicio registrado',
            servicio: await repository.crear(datos)
        });
    } catch (error) {
        next(error);
    }
}

// Actualizar servicio
async function actualizar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const servicio = await repository.actualizar(id, datos);

        if (!servicio) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado o desactivado'
            });
        }

        res.json({
            mensaje: 'Servicio actualizado',
            servicio
        });
    } catch (error) {
        next(error);
    }
}

// Desactivar servicio
async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const desactivado = await repository.desactivar(id);

        if (!desactivado) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado o ya desactivado'
            });
        }

        res.json({
            mensaje: 'Servicio desactivado'
        });
    } catch (error) {
        next(error);
    }
}

// Reactivar servicio
async function reactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const reactivado = await repository.reactivar(id);

        if (!reactivado) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado o ya activo'
            });
        }

        const servicio = await repository.buscarPorId(id);

        res.json({
            mensaje: 'Servicio reactivado',
            servicio
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    listarAdministracion,
    obtener,
    crear,
    actualizar,
    desactivar,
    reactivar
};
