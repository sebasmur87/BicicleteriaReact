const pool = require('../config/db');

// Listar todas las ventas
async function listar() {
    const [filas] = await pool.execute(`
        SELECT
            v.id_venta,
            v.id_cliente,
            v.fecha,
            v.total,
            v.estado,
            v.activo,
            c.nombre AS cliente_nombre,
            c.apellido AS cliente_apellido
        FROM venta v
        INNER JOIN cliente c
            ON v.id_cliente = c.id
        ORDER BY v.id_venta DESC
    `);

    return filas;
}

// Buscar venta por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT *
         FROM venta
         WHERE id_venta = ?`,
        [id]
    );

    return filas[0] || null;
}

// Listar clientes activos
async function listarClientes() {
    const [filas] = await pool.execute(`
        SELECT
            c.id,
            c.nombre,
            c.apellido
        FROM cliente c
        INNER JOIN rol r
            ON c.rol_id = r.id
        WHERE r.nombre = 'cliente'
        AND c.activo = 1
        ORDER BY c.nombre ASC
    `);

    return filas;
}

// Registrar una compra desde el catálogo
async function registrarCompra(idCliente, productos) {
    const conexion = await pool.getConnection();

    try {
        await conexion.beginTransaction();

        // Unificar productos repetidos en el carrito
        const cantidades = new Map();

        for (const producto of productos) {
            const anterior = cantidades.get(producto.id_producto) || 0;

            cantidades.set(
                producto.id_producto,
                anterior + producto.cantidad
            );
        }

        const productosCompra = [];
        let total = 0;

        // Comprobar productos y existencias
        for (const [idProducto, cantidad] of cantidades) {
            const [filas] = await conexion.execute(`
                SELECT id_producto, nombre, precio, stock
                FROM producto
                WHERE id_producto = ?
                AND activo = 1
                AND est_disponibilidad = 'Disponible'
                FOR UPDATE
            `, [idProducto]);

            const producto = filas[0];

            if (!producto) {
                const error = new Error(
                    `El producto ${idProducto} no está disponible`
                );
                error.statusCode = 400;
                throw error;
            }

            if (producto.stock < cantidad) {
                const error = new Error(
                    `Existencias insuficientes para ${producto.nombre}`
                );
                error.statusCode = 400;
                throw error;
            }

            const precio = Number(producto.precio);
            const subtotal = Math.round(precio * cantidad * 100) / 100;

            total += subtotal;

            productosCompra.push({
                id_producto: producto.id_producto,
                cantidad,
                precio_unitario: precio,
                subtotal,
                stockRestante: producto.stock - cantidad
            });
        }

        total = Math.round(total * 100) / 100;

        // Registrar la venta
        const [resultadoVenta] = await conexion.execute(`
            INSERT INTO venta (id_cliente, total, estado)
            VALUES (?, ?, 'Pendiente')
        `, [idCliente, total]);

        const idVenta = resultadoVenta.insertId;

        // Registrar los detalles y actualizar el inventario
        for (const producto of productosCompra) {
            await conexion.execute(`
                INSERT INTO detalle_venta (
                    id_venta,
                    id_producto,
                    cantidad,
                    precio_unitario,
                    subtotal
                )
                VALUES (?, ?, ?, ?, ?)
            `, [
                idVenta,
                producto.id_producto,
                producto.cantidad,
                producto.precio_unitario,
                producto.subtotal
            ]);

            await conexion.execute(`
                UPDATE producto
                SET
                    stock = ?,
                    est_disponibilidad = ?
                WHERE id_producto = ?
            `, [
                producto.stockRestante,
                producto.stockRestante > 0
                    ? 'Disponible'
                    : 'No Disponible',
                producto.id_producto
            ]);
        }

        await conexion.commit();

        return {
            id_venta: idVenta,
            total,
            estado: 'Pendiente'
        };

    } catch (error) {
        await conexion.rollback();
        throw error;

    } finally {
        conexion.release();
    }
}

// Cambiar estado de la venta
async function actualizarEstado(id, estado) {
    const [resultado] = await pool.execute(
        `UPDATE venta
         SET estado = ?
         WHERE id_venta = ?`,
        [estado, id]
    );

    return resultado.affectedRows;
}

// Activar o desactivar venta
async function cambiarActivo(id, activo) {
    const [resultado] = await pool.execute(
        `UPDATE venta
         SET activo = ?
         WHERE id_venta = ?`,
        [activo, id]
    );

    return resultado.affectedRows;
}

module.exports = {
    listar,
    buscarPorId,
    listarClientes,
    registrarCompra,
    actualizarEstado,
    cambiarActivo
};