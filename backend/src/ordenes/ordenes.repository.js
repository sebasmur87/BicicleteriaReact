
const pool = require('../config/db');

// Listar todas las órdenes
async function listar() {
    const [filas] = await pool.execute(`
        SELECT
            o.id_orden,
            o.id_cliente,
            o.id_servicio,
            o.id_empleado,
            o.descripcion,
            o.fecha_solicitud,
            o.fecha_entrega,
            o.estado,
            o.activo,

            c.nombre AS cliente_nombre,
            c.apellido AS cliente_apellido,

            s.nombre AS servicio_nombre,
            s.precio AS servicio_precio,

            e.nombre AS empleado_nombre,
            e.apellido AS empleado_apellido

        FROM orden_taller o

        INNER JOIN cliente c
            ON o.id_cliente = c.id

        INNER JOIN servicio s
            ON o.id_servicio = s.id_servicio

        LEFT JOIN cliente e
            ON o.id_empleado = e.id

        ORDER BY o.id_orden DESC
    `);

    return filas;
}

// Buscar orden por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT *
         FROM orden_taller
         WHERE id_orden = ?`,
        [id]
    );

    return filas[0] || null;
}

// Listar órdenes de un cliente específico
// Listar únicamente las órdenes activas de un cliente específico
async function listarPorCliente(idCliente) {
    const [filas] = await pool.execute(`
        SELECT
            o.id_orden,
            o.id_cliente,
            o.id_servicio,
            o.id_empleado,
            o.descripcion,
            o.fecha_solicitud,
            o.fecha_entrega,
            o.estado,
            o.activo,

            s.nombre AS servicio_nombre,
            s.precio AS servicio_precio,

            e.nombre AS empleado_nombre,
            e.apellido AS empleado_apellido

        FROM orden_taller o

        INNER JOIN servicio s
            ON o.id_servicio = s.id_servicio

        LEFT JOIN cliente e
            ON o.id_empleado = e.id

        WHERE o.id_cliente = ?
        AND o.activo = 1

        ORDER BY o.id_orden DESC
    `, [idCliente]);

    return filas;
}

// Consultar clientes disponibles
async function listarClientes() {
    const [filas] = await pool.execute(`
        SELECT c.id, c.nombre, c.apellido
        FROM cliente c
        INNER JOIN rol r ON c.rol_id = r.id
        WHERE r.nombre = 'cliente'
        AND c.activo = 1
        ORDER BY c.nombre ASC
    `);

    return filas;
}

// Consultar empleados disponibles
async function listarEmpleados() {
    const [filas] = await pool.execute(`
        SELECT c.id, c.nombre, c.apellido
        FROM cliente c
        INNER JOIN rol r ON c.rol_id = r.id
        WHERE r.nombre = 'empleado'
        AND c.activo = 1
        ORDER BY c.nombre ASC
    `);

    return filas;
}

// Consultar servicios disponibles
async function listarServicios() {
    const [filas] = await pool.execute(`
        SELECT id_servicio, nombre, precio
        FROM servicio
        WHERE activo = 1
        AND estado = 'Disponible'
        ORDER BY nombre ASC
    `);

    return filas;
}

// Verificar que un servicio esté disponible
async function buscarServicioDisponible(idServicio) {
    const [filas] = await pool.execute(`
        SELECT id_servicio, nombre, precio
        FROM servicio
        WHERE id_servicio = ?
        AND activo = 1
        AND estado = 'Disponible'
    `, [idServicio]);

    return filas[0] || null;
}

// Registrar una orden desde el panel de administrador o empleado
async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO orden_taller (
            id_cliente,
            id_servicio,
            id_empleado,
            descripcion,
            fecha_solicitud,
            fecha_entrega,
            estado
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            datos.id_cliente,
            datos.id_servicio,
            datos.id_empleado,
            datos.descripcion || null,
            datos.fecha_solicitud,
            datos.fecha_entrega || null,
            datos.estado
        ]
    );

    return resultado.insertId;
}

// Registrar una solicitud desde el panel del cliente
async function crearSolicitudCliente(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO orden_taller (
            id_cliente,
            id_servicio,
            id_empleado,
            descripcion,
            fecha_solicitud,
            fecha_entrega,
            estado
        ) VALUES (?, ?, NULL, ?, ?, NULL, 'Pendiente')`,
        [
            datos.id_cliente,
            datos.id_servicio,
            datos.descripcion || null,
            datos.fecha_solicitud
        ]
    );

    return resultado.insertId;
}

// Actualizar una orden
async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE orden_taller
         SET
            id_cliente = ?,
            id_servicio = ?,
            id_empleado = ?,
            descripcion = ?,
            fecha_solicitud = ?,
            fecha_entrega = ?,
            estado = ?
         WHERE id_orden = ?`,
        [
            datos.id_cliente,
            datos.id_servicio,
            datos.id_empleado,
            datos.descripcion || null,
            datos.fecha_solicitud,
            datos.fecha_entrega || null,
            datos.estado,
            id
        ]
    );

    return resultado.affectedRows;
}

// Activar o desactivar una orden
async function cambiarEstado(id, activo) {
    const [resultado] = await pool.execute(
        `UPDATE orden_taller
         SET activo = ?
         WHERE id_orden = ?`,
        [activo, id]
    );

    return resultado.affectedRows;
}

module.exports = {
    listar,
    buscarPorId,
    listarPorCliente,
    listarClientes,
    listarEmpleados,
    listarServicios,
    buscarServicioDisponible,
    crear,
    crearSolicitudCliente,
    actualizar,
    cambiarEstado
};
