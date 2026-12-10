
const { z } = require('zod');
const argon2 = require('argon2');
const repository = require('./empleados.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(100),
    apellido: z.string().trim().min(2).max(100),
    telefono: z.string().trim().min(7).max(20),
    correo: z.string().trim().email().max(150),
    direccion: z.string().trim().min(3).max(200),
    cargo: z.string().trim().min(2).max(60),
    password: z.string().optional()
}).strict();

const estadoSchema = z.object({
    activo: z.boolean()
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
            mensaje: 'Datos del empleado inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });

        return null;
    }

    return resultado.data;
}

// Listar empleados.
async function listar(req, res, next) {
    try {
        const empleados = await repository.listar();

        res.json({ empleados });
    } catch (error) {
        next(error);
    }
}

// Crear empleado.
async function crear(req, res, next) {
    const datos = validarDatos(req, res);

    if (!datos) return;

    if (!datos.password || datos.password.length < 8) {
        return res.status(400).json({
            mensaje: 'La contraseña debe tener mínimo 8 caracteres'
        });
    }

    try {
        const correoExiste = await repository.buscarPorCorreo(datos.correo);

        if (correoExiste) {
            return res.status(409).json({
                mensaje: 'Ese correo ya está registrado'
            });
        }

        const rol = await repository.obtenerRolEmpleado();

        if (!rol) {
            return res.status(500).json({
                mensaje: 'No existe el rol empleado en la base de datos'
            });
        }

        const passwordHash = await argon2.hash(datos.password, {
            type: argon2.argon2id
        });

        const empleado = await repository.crear({
            ...datos,
            passwordHash,
            rolId: rol.id
        });

        res.status(201).json({
            mensaje: 'Empleado registrado correctamente',
            empleado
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

// Actualizar empleado.
async function actualizar(req, res, next) {
    const id = validarId(req, res);

    if (id === null) return;

    const datos = validarDatos(req, res);

    if (!datos) return;

    if (datos.password && datos.password.length < 8) {
        return res.status(400).json({
            mensaje: 'La nueva contraseña debe tener mínimo 8 caracteres'
        });
    }

    try {
        const empleadoExiste = await repository.buscarPorId(id);

        if (!empleadoExiste) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        const correoExiste = await repository.buscarPorCorreo(
            datos.correo,
            id
        );

        if (correoExiste) {
            return res.status(409).json({
                mensaje: 'Ese correo ya pertenece a otra cuenta'
            });
        }

        let passwordHash = null;

        if (datos.password) {
            passwordHash = await argon2.hash(datos.password, {
                type: argon2.argon2id
            });
        }

        const empleado = await repository.actualizar(id, {
            ...datos,
            passwordHash
        });

        res.json({
            mensaje: 'Empleado actualizado correctamente',
            empleado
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

// Activar o desactivar empleado.
async function cambiarEstado(req, res, next) {
    const id = validarId(req, res);

    if (id === null) return;

    const resultado = estadoSchema.safeParse(req.body);

    if (!resultado.success) {
        return res.status(400).json({
            mensaje: 'Debes enviar un estado válido'
        });
    }

    try {
        const empleado = await repository.cambiarEstado(
            id,
            resultado.data.activo
        );

        if (!empleado) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        res.json({
            mensaje: resultado.data.activo
                ? 'Empleado activado correctamente'
                : 'Empleado desactivado correctamente',
            empleado
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    crear,
    actualizar,
    cambiarEstado
};
