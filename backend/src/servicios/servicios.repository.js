const pool = require('../config/db');

async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_servicio, nombre, descripcion, precio,
                tiempo_estimado, estado
         FROM servicio
         WHERE activo = 1
         ORDER BY id_servicio DESC`
    );

    return filas;
}

async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_servicio, nombre, descripcion, precio,
                tiempo_estimado, estado
         FROM servicio
         WHERE id_servicio = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO servicio
         (nombre, descripcion, precio, tiempo_estimado, estado)
         VALUES (?, ?, ?, ?, ?)`,
        [
            datos.nombre,
            datos.descripcion,
            datos.precio,
            datos.tiempo_estimado,
            datos.estado
        ]
    );

    return buscarPorId(resultado.insertId);
}

async function actualizar(id, datos) {
    await pool.execute(
        `UPDATE servicio SET
         nombre = ?, descripcion = ?, precio = ?,
         tiempo_estimado = ?, estado = ?
         WHERE id_servicio = ? AND activo = 1`,
        [
            datos.nombre,
            datos.descripcion,
            datos.precio,
            datos.tiempo_estimado,
            datos.estado,
            id
        ]
    );

    return buscarPorId(id);
}

async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE servicio SET activo = 0
         WHERE id_servicio = ? AND activo = 1`,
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