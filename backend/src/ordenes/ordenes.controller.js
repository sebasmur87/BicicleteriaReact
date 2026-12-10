
const { z } = require('zod');
const repository = require('./ordenes.repository');

// Esquema para las órdenes del administrador y empleado
const esquemaOrden = z.object({
    id_cliente: z.coerce.number().int().positive(),
    id_servicio: z.coerce.number().int().positive(),
    id_empleado: z.coerce.number().int().positive(),

    descripcion: z.string().max(1000).optional().nullable(),

    fecha_solicitud: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),

    fecha_entrega: z.union([
        z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        z.literal(''),
        z.null()
    ]).optional(),

    estado: z.enum([
        'Pendiente',
        'En proceso',
        'Finalizado',
        'Cancelado'
    ])
});

// Esquema para solicitudes de clientes
const esquemaSolicitudCliente = z.object({
    id_servicio: z.coerce.number().int().positive(),

    descripcion: z.string().trim().max(1000).optional().nullable(),

    fecha_solicitud: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});

// Comprobar que la fecha exista realmente
function fechaValida(fecha) {
    const valor = new Date(`${fecha}T00:00:00`);

    return !Number.isNaN(valor.getTime()) &&
        valor.toISOString().slice(0, 10) === fecha;
}

// Listar todas las órdenes para administrador y empleado
async function listar(req, res) {
    try {
        const ordenes = await repository.listar();

        return res.json(ordenes);
    } catch (error) {
        console.error('Error al listar órdenes:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar las órdenes'
        });
    }
}

// Listar únicamente las órdenes del cliente autenticado
async function listarMisOrdenes(req, res) {
    try {
        const ordenes = await repository.listarPorCliente(
            req.usuarioId
        );

        return res.json(ordenes);
    } catch (error) {
        console.error('Error al consultar las órdenes del cliente:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar tus órdenes'
        });
    }
}

// Consultar servicios disponibles para el cliente
async function listarServiciosCliente(req, res) {
    try {
        const servicios = await repository.listarServicios();

        return res.json(servicios);
    } catch (error) {
        console.error('Error al consultar servicios:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los servicios disponibles'
        });
    }
}

// Obtener opciones para formularios de administrador y empleado
async function obtenerOpciones(req, res) {
    try {
        const [clientes, empleados, servicios] = await Promise.all([
            repository.listarClientes(),
            repository.listarEmpleados(),
            repository.listarServicios()
        ]);

        return res.json({
            clientes,
            empleados,
            servicios
        });
    } catch (error) {
        console.error('Error al obtener opciones:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los datos del formulario'
        });
    }
}

// Registrar una orden para administrador y empleado
async function crear(req, res) {
    try {
        const resultado = esquemaOrden.safeParse(req.body);

        if (!resultado.success) {
            return res.status(400).json({
                mensaje: 'Los datos de la orden no son válidos',
                errores: resultado.error.issues
            });
        }

        const id = await repository.crear(resultado.data);

        return res.status(201).json({
            mensaje: 'Orden registrada correctamente',
            id_orden: id
        });
    } catch (error) {
        console.error('Error al crear orden:', error);

        return res.status(500).json({
            mensaje: 'Error al registrar la orden'
        });
    }
}

// Agendar servicio desde el panel del cliente
async function crearSolicitudCliente(req, res) {
    try {
        const resultado = esquemaSolicitudCliente.safeParse(req.body);

        if (!resultado.success) {
            return res.status(400).json({
                mensaje: 'Los datos de la solicitud no son válidos',
                errores: resultado.error.issues
            });
        }

        const datos = resultado.data;

        if (!fechaValida(datos.fecha_solicitud)) {
            return res.status(400).json({
                mensaje: 'La fecha seleccionada no es válida'
            });
        }

        const servicio = await repository.buscarServicioDisponible(
            datos.id_servicio
        );

        if (!servicio) {
            return res.status(400).json({
                mensaje: 'El servicio seleccionado no está disponible'
            });
        }

        const id = await repository.crearSolicitudCliente({
            id_cliente: req.usuarioId,
            id_servicio: datos.id_servicio,
            descripcion: datos.descripcion,
            fecha_solicitud: datos.fecha_solicitud
        });

        return res.status(201).json({
            mensaje: 'Servicio agendado correctamente',
            id_orden: id
        });

    } catch (error) {
        console.error('Error al agendar servicio:', error);

        return res.status(500).json({
            mensaje: 'Error al agendar el servicio'
        });
    }
}

// Actualizar orden
async function actualizar(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: 'El ID de la orden no es válido'
            });
        }

        const existente = await repository.buscarPorId(id);

        if (!existente) {
            return res.status(404).json({
                mensaje: 'La orden no existe'
            });
        }

        const resultado = esquemaOrden.safeParse(req.body);

        if (!resultado.success) {
            return res.status(400).json({
                mensaje: 'Los datos de la orden no son válidos',
                errores: resultado.error.issues
            });
        }

        await repository.actualizar(id, resultado.data);

        return res.json({
            mensaje: 'Orden actualizada correctamente'
        });
    } catch (error) {
        console.error('Error al actualizar orden:', error);

        return res.status(500).json({
            mensaje: 'Error al actualizar la orden'
        });
    }
}

// Activar o desactivar orden
async function cambiarEstado(req, res) {
    try {
        const id = Number(req.params.id);
        const { activo } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: 'El ID de la orden no es válido'
            });
        }

        if (activo !== 0 && activo !== 1) {
            return res.status(400).json({
                mensaje: 'El estado activo debe ser 0 o 1'
            });
        }

        const existente = await repository.buscarPorId(id);

        if (!existente) {
            return res.status(404).json({
                mensaje: 'La orden no existe'
            });
        }

        await repository.cambiarEstado(id, activo);

        return res.json({
            mensaje: activo
                ? 'Orden activada correctamente'
                : 'Orden desactivada correctamente'
        });
    } catch (error) {
        console.error('Error al cambiar estado:', error);

        return res.status(500).json({
            mensaje: 'Error al cambiar el estado de la orden'
        });
    }
}

module.exports = {
    listar,
    listarMisOrdenes,
    listarServiciosCliente,
    obtenerOpciones,
    crear,
    crearSolicitudCliente,
    actualizar,
    cambiarEstado
};
