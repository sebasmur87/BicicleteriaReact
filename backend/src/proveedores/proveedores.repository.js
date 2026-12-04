
const pool = require('../config/db');

async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_proveedor, nombre, telefono, correo, direccion, estado
         FROM proveedor
         WHERE activo = 1
         ORDER BY id_proveedor DESC`
    );

    return filas;
}

async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_proveedor, nombre, telefono, correo, direccion, estado
         FROM proveedor
         WHERE id_proveedor = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO proveedor
         (nombre, telefono, correo, direccion, estado)
         VALUES (?, ?, ?, ?, ?)`,
        [
            datos.nombre,
            datos.telefono,
            datos.correo,
            datos.direccion,
            datos.estado
        ]
    );

    return buscarPorId(resultado.insertId);
}

async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE proveedor SET
         nombre = ?, telefono = ?, correo = ?,
         direccion = ?, estado = ?
         WHERE id_proveedor = ? AND activo = 1`,
        [
            datos.nombre,
            datos.telefono,
            datos.correo,
            datos.direccion,
            datos.estado,
            id
        ]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE proveedor
         SET activo = 0
         WHERE id_proveedor = ? AND activo = 1`,
        [id]
    );

    return resultado.affectedRows > 0;
}

module.exports = {
    listar,
    buscarPorId,
    crear,
    actualizar,
    desactivar
};
