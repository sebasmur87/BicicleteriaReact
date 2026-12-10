
const { z } = require('zod');
const repository = require('./clientes.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(100),
    apellido: z.string().trim().min(2).max(100),
    telefono: z.string().trim().min(7).max(20),
    correo: z.string().trim().email().max(150),
    direccion: z.string().trim().min(3).max(200)
}).strict();

// Validar ID recibido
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

// Validar datos del cliente
function validarDatos(req, res) {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: 'Datos del cliente inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });

        return null;
    }

    return resultado.data;
}

// Listar clientes activos
async function listar(req, res, next) {
    try {
        res.json({
            clientes: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

// Listar todos los clientes para administración
async function listarAdministracion(req, res, next) {
    try {
        res.json({
            clientes: await repository.listarAdministracion()
        });
    } catch (error) {
        next(error);
    }
}

// Consultar cliente por ID
async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const cliente = await repository.buscarPorId(id);

        if (!cliente) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado'
            });
        }

        res.json({ cliente });
    } catch (error) {
        next(error);
    }
}

// Actualizar cliente
async function actualizar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const cliente = await repository.actualizar(id, datos);

        if (!cliente) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado o desactivado'
            });
        }

        res.json({
            mensaje: 'Cliente actualizado correctamente',
            cliente
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'Ese correo ya está registrado'
            });
        }

        next(error);
    }
}

// Desactivar cliente
async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const desactivado = await repository.desactivar(id);

        if (!desactivado) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado o ya desactivado'
            });
        }

        res.json({
            mensaje: 'Cliente desactivado correctamente'
        });
    } catch (error) {
        next(error);
    }
}

// Reactivar cliente
async function reactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const reactivado = await repository.reactivar(id);

        if (!reactivado) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado o ya activo'
            });
        }

        const cliente = await repository.buscarPorId(id);

        res.json({
            mensaje: 'Cliente reactivado correctamente',
            cliente
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    listarAdministracion,
    obtener,
    actualizar,
    desactivar,
    reactivar
};
