
const { z } = require('zod');
const repository = require('./categorias.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(50),
    descripcion: z.string().trim().min(1).max(100)
}).strict();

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

function validarDatos(req, res) {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: 'Datos de la categoría inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });

        return null;
    }

    return resultado.data;
}

// Listar categorías activas
async function listar(req, res, next) {
    try {
        res.json({
            categorias: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

// Listar todas las categorías para el administrador
async function listarAdministracion(req, res, next) {
    try {
        res.json({
            categorias: await repository.listarAdministracion()
        });
    } catch (error) {
        next(error);
    }
}

// Consultar categoría activa por ID
async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const categoria = await repository.buscarPorId(id);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada o inactiva'
            });
        }

        res.json({ categoria });
    } catch (error) {
        next(error);
    }
}

// Crear categoría
async function crear(req, res, next) {
    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const categoria = await repository.crear(datos);

        res.status(201).json({
            mensaje: 'Categoría registrada correctamente',
            categoria
        });
    } catch (error) {
        next(error);
    }
}

// Actualizar categoría
async function actualizar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const categoria = await repository.actualizar(id, datos);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada o inactiva'
            });
        }

        res.json({
            mensaje: 'Categoría actualizada correctamente',
            categoria
        });
    } catch (error) {
        next(error);
    }
}

// Desactivar categoría
async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const desactivada = await repository.desactivar(id);

        if (!desactivada) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada o ya está inactiva'
            });
        }

        res.json({
            mensaje: 'Categoría desactivada correctamente'
        });
    } catch (error) {
        next(error);
    }
}

// Reactivar categoría
async function reactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const reactivada = await repository.reactivar(id);

        if (!reactivada) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada o ya está activa'
            });
        }

        res.json({
            mensaje: 'Categoría reactivada correctamente'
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
