
const pool = require('../config/db');

// Consultar todos los detalles de todas las ventas
async function listarTodos() {

    const [resultado] = await pool.query(
        `SELECT
            d.id_detalle,
            d.id_venta,
            d.id_producto,
            p.nombre AS producto,
            d.cantidad,
            d.precio_unitario,
            d.subtotal
        FROM detalle_venta d
        INNER JOIN producto p
            ON d.id_producto = p.id_producto
        ORDER BY d.id_detalle DESC`
    );

    return resultado;
}

// Consultar los detalles de una venta específica
async function listarPorVenta(idVenta) {

    const [resultado] = await pool.query(
        `SELECT
            d.id_detalle,
            d.id_venta,
            d.id_producto,
            p.nombre AS producto,
            d.cantidad,
            d.precio_unitario,
            d.subtotal
        FROM detalle_venta d
        INNER JOIN producto p
            ON d.id_producto = p.id_producto
        WHERE d.id_venta = ?
        ORDER BY d.id_detalle ASC`,
        [idVenta]
    );

    return resultado;
}

module.exports = {
    listarTodos,
    listarPorVenta
};
