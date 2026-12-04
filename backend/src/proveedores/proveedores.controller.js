
const { z } = require('zod');
const repository = require('./proveedores.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(50),
    telefono: z.string().trim().min(7).max(20),
    correo: z.string().trim().email().max(100),
    direccion: z.string().trim().min(3).max(100),
    estado: z.enum(['Disponible', 'No Disponible'])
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
            mensaje: 'Datos del proveedor inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });

        return null;
    }

    return resultado.data;
}

async function listar(req, res, next) {
    try {
        res.json({
            proveedores: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const proveedor = await repository.buscarPorId(id);

        if (!proveedor) {
            return res.status(404).json({
                mensaje: 'Proveedor no encontrado'
            });
        }

        res.json({ proveedor });
    } catch (error) {
        next(error);
    }
}

async function crear(req, res, next) {
    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        res.status(201).json({
            mensaje: 'Proveedor registrado',
            proveedor: await repository.crear(datos)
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
        const proveedor = await repository.actualizar(id, datos);

        if (!proveedor) {
            return res.status(404).json({
                mensaje: 'Proveedor no encontrado'
            });
        }

        res.json({
            mensaje: 'Proveedor actualizado',
            proveedor
        });
    } catch (error) {
        next(error);
    }
}

async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const desactivado = await repository.desactivar(id);

        if (!desactivado) {
            return res.status(404).json({
                mensaje: 'Proveedor no encontrado'
            });
        }

        res.json({
            mensaje: 'Proveedor desactivado'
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
