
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

async function listar(req, res, next) {
    try {
        res.json({
            categorias: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const categoria = await repository.buscarPorId(id);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.json({ categoria });
    } catch (error) {
        next(error);
    }
}

async function crear(req, res, next) {
    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        res.status(201).json({
            mensaje: 'Categoría registrada',
            categoria: await repository.crear(datos)
        });
    } catch (error) {
        next(error);
    }
}

async function actualizar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const categoria = await repository.actualizar(id, datos);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.json({
            mensaje: 'Categoría actualizada',
            categoria
        });
    } catch (error) {
        next(error);
    }
}

async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const desactivada = await repository.desactivar(id);

        if (!desactivada) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.json({
            mensaje: 'Categoría desactivada'
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    obtener,
    crear,
    actualizar,
    desactivar
};
