const { z } = require('zod');
const repository = require('./ventas.repository');

// Listar ventas
async function listar(req, res) {
    try {
        const ventas = await repository.listar();

        return res.json(ventas);

    } catch (error) {
        console.error('Error al listar ventas:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar las ventas'
        });
    }
}

// Obtener clientes
async function listarClientes(req, res) {
    try {
        const clientes = await repository.listarClientes();

        return res.json(clientes);

    } catch (error) {
        console.error('Error al consultar clientes:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los clientes'
        });
    }
}

// Validar productos enviados desde el carrito
const esquemaCompra = z.object({
    productos: z.array(
        z.object({
            id_producto: z.coerce.number().int().positive(),
            cantidad: z.coerce.number().int().positive()
        })
    ).min(1).max(50)
});

// Registrar compra de un cliente
async function comprar(req, res) {
    try {
        const resultado = esquemaCompra.safeParse(req.body);

        if (!resultado.success) {
            return res.status(400).json({
                mensaje: 'Los productos de la compra no son válidos',
                errores: resultado.error.issues
            });
        }

        // El ID del cliente se obtiene del token, nunca del frontend
        const venta = await repository.registrarCompra(
            req.usuarioId,
            resultado.data.productos
        );

        return res.status(201).json({
            mensaje: 'Compra registrada correctamente',
            venta
        });

    } catch (error) {
        console.error('Error al registrar compra:', error);

        return res.status(error.statusCode || 500).json({
            mensaje: error.statusCode
                ? error.message
                : 'Error al registrar la compra'
        });
    }
}

// Actualizar estado
async function actualizarEstado(req, res) {
    try {
        const id = Number(req.params.id);

        const esquema = z.object({
            estado: z.enum([
                'Pendiente',
                'Pagada',
                'Cancelada'
            ])
        });

        const resultado = esquema.safeParse(req.body);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: 'ID de venta inválido'
            });
        }

        if (!resultado.success) {
            return res.status(400).json({
                mensaje: 'Estado de venta inválido'
            });
        }

        const venta = await repository.buscarPorId(id);

        if (!venta) {
            return res.status(404).json({
                mensaje: 'Venta no encontrada'
            });
        }

        await repository.actualizarEstado(
            id,
            resultado.data.estado
        );

        return res.json({
            mensaje: 'Estado de venta actualizado correctamente'
        });

    } catch (error) {
        console.error('Error al actualizar venta:', error);

        return res.status(500).json({
            mensaje: 'Error al actualizar el estado'
        });
    }
}

// Activar o desactivar
async function cambiarActivo(req, res) {
    try {
        const id = Number(req.params.id);
        const { activo } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: 'ID de venta inválido'
            });
        }

        if (activo !== 0 && activo !== 1) {
            return res.status(400).json({
                mensaje: 'El valor activo debe ser 0 o 1'
            });
        }

        const venta = await repository.buscarPorId(id);

        if (!venta) {
            return res.status(404).json({
                mensaje: 'Venta no encontrada'
            });
        }

        await repository.cambiarActivo(id, activo);

        return res.json({
            mensaje: 'Disponibilidad de la venta actualizada'
        });

    } catch (error) {
        console.error('Error al cambiar venta:', error);

        return res.status(500).json({
            mensaje: 'Error al cambiar la venta'
        });
    }
}

module.exports = {
    listar,
    listarClientes,
    comprar,
    actualizarEstado,
    cambiarActivo
};