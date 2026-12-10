
const pool = require('../config/db');

// Listar productos activos
async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_producto, nombre, descripcion, precio, imagen,
        stock, est_disponibilidad, id_categoria, id_proveedor
        FROM producto
        WHERE activo = 1
        ORDER BY id_producto DESC`
    );

    return filas;
}

// Listar productos disponibles para el catálogo público
async function listarCatalogo() {
    const [filas] = await pool.execute(`
        SELECT
            id_producto,
            nombre,
            descripcion,
            precio,
            imagen,
            stock,
            est_disponibilidad
        FROM producto
        WHERE activo = 1
        AND est_disponibilidad = 'Disponible'
        AND stock > 0
        ORDER BY id_producto DESC
        LIMIT 6
    `);

    return filas;
}

// Listar todos los productos para el administrador
async function listarAdministracion() {
    const [filas] = await pool.execute(
        `SELECT id_producto, nombre, descripcion, precio, imagen,
        stock, est_disponibilidad, id_categoria, id_proveedor, activo
        FROM producto
        ORDER BY id_producto DESC`
    );

    return filas;
}

// Buscar un producto activo por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_producto, nombre, descripcion, precio, imagen,
        stock, est_disponibilidad, id_categoria, id_proveedor
        FROM producto
        WHERE id_producto = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

// Registrar producto
async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO producto
        (nombre, descripcion, precio, imagen, stock,
        est_disponibilidad, id_categoria, id_proveedor)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            datos.nombre,
            datos.descripcion,
            datos.precio,
            datos.imagen,
            datos.stock,
            datos.est_disponibilidad,
            datos.id_categoria,
            datos.id_proveedor
        ]
    );

    return buscarPorId(resultado.insertId);
}

// Actualizar producto activo
async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE producto SET
        nombre = ?, descripcion = ?, precio = ?, imagen = ?,
        stock = ?, est_disponibilidad = ?, id_categoria = ?,
        id_proveedor = ?
        WHERE id_producto = ? AND activo = 1`,
        [
            datos.nombre,
            datos.descripcion,
            datos.precio,
            datos.imagen,
            datos.stock,
            datos.est_disponibilidad,
            datos.id_categoria,
            datos.id_proveedor,
            id
        ]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

// Desactivar sin eliminar físicamente
async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE producto
        SET activo = 0
        WHERE id_producto = ? AND activo = 1`,
        [id]
    );

    return resultado.affectedRows > 0;
}

// Reactivar producto
async function reactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE producto
        SET activo = 1
        WHERE id_producto = ? AND activo = 0`,
        [id]
    );

    return resultado.affectedRows > 0;
}

module.exports = {
    listar,
    listarCatalogo,
    listarAdministracion,
    buscarPorId,
    crear,
    actualizar,
    desactivar,
    reactivar
};
