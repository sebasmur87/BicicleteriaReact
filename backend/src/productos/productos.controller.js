
const { z } = require('zod');
const repository = require('./productos.repository');
const categoriasRepository = require('../categorias/categorias.repository');
const proveedoresRepository = require('../proveedores/proveedores.repository');

const schema = z.object({
    nombre: z.string().trim().min(2).max(30),
    descripcion: z.string().trim().min(1).max(50),
    precio: z.number().positive().finite().max(99999999.99),
    imagen: z.string().trim().min(1).max(255),
    stock: z.number().int().min(0),
    est_disponibilidad: z.enum(['Disponible', 'No Disponible']),
    id_categoria: z.number().int().positive(),
    id_proveedor: z.number().int().positive()
}).strict();

function validarId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({ mensaje: 'ID inválido' });
        return null;
    }

    return id;
}

function validarDatos(req, res) {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: 'Datos del producto inválidos',
            errores: z.flattenError(resultado.error).fieldErrors
        });
        return null;
    }

    return resultado.data;
}

// Comprobar que categoría y proveedor estén activos
async function validarRelacionesActivas(datos, res) {
    const categoria = await categoriasRepository.buscarPorId(datos.id_categoria);

    if (!categoria) {
        res.status(409).json({
            mensaje: 'La categoría no existe o está inactiva'
        });
        return false;
    }

    const proveedor = await proveedoresRepository.buscarPorId(datos.id_proveedor);

    if (!proveedor) {
        res.status(409).json({
            mensaje: 'El proveedor no existe o está inactivo'
        });
        return false;
    }

    return true;
}

// Listar productos activos
async function listar(req, res, next) {
    try {
        res.json({
            productos: await repository.listar()
        });
    } catch (error) {
        next(error);
    }
}

// Listar productos para el catálogo público
async function listarCatalogo(req, res, next) {
    try {
        res.json({
            productos: await repository.listarCatalogo()
        });
    } catch (error) {
        next(error);
    }
}

// Listar activos e inactivos para administración
async function listarAdministracion(req, res, next) {
    try {
        res.json({
            productos: await repository.listarAdministracion()
        });
    } catch (error) {
        next(error);
    }
}

// Consultar un producto
async function obtener(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const producto = await repository.buscarPorId(id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({ producto });
    } catch (error) {
        next(error);
    }
}

// Crear producto
async function crear(req, res, next) {
    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const relacionesValidas = await validarRelacionesActivas(datos, res);
        if (!relacionesValidas) return;

        const producto = await repository.crear(datos);

        res.status(201).json({
            mensaje: 'Producto registrado correctamente',
            producto
        });
    } catch (error) {
        next(error);
    }
}

// Actualizar producto
async function actualizar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    const datos = validarDatos(req, res);
    if (!datos) return;

    try {
        const relacionesValidas = await validarRelacionesActivas(datos, res);
        if (!relacionesValidas) return;

        const producto = await repository.actualizar(id, datos);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado o inactivo'
            });
        }

        res.json({
            mensaje: 'Producto actualizado correctamente',
            producto
        });
    } catch (error) {
        next(error);
    }
}

// Desactivar producto
async function desactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const resultado = await repository.desactivar(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado o ya está inactivo'
            });
        }

        res.json({
            mensaje: 'Producto desactivado correctamente'
        });
    } catch (error) {
        next(error);
    }
}

// Reactivar producto
async function reactivar(req, res, next) {
    const id = validarId(req, res);
    if (id === null) return;

    try {
        const resultado = await repository.reactivar(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado o ya está activo'
            });
        }

        res.json({
            mensaje: 'Producto reactivado correctamente'
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    listarCatalogo,
    listarAdministracion,
    obtener,
    crear,
    actualizar,
    desactivar,
    reactivar
};
