
const pool = require('../config/db');

async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_categoria, nombre, descripcion
         FROM categoria
         WHERE activo = 1
         ORDER BY id_categoria DESC`
    );

    return filas;
}

async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_categoria, nombre, descripcion
         FROM categoria
         WHERE id_categoria = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO categoria (nombre, descripcion)
         VALUES (?, ?)`,
        [datos.nombre, datos.descripcion]
    );

    return buscarPorId(resultado.insertId);
}

async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE categoria
         SET nombre = ?, descripcion = ?
         WHERE id_categoria = ? AND activo = 1`,
        [datos.nombre, datos.descripcion, id]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE categoria
         SET activo = 0
         WHERE id_categoria = ? AND activo = 1`,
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
