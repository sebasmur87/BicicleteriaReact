
const pool = require('../config/db');

// Listar solamente categorías activas
async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_categoria, nombre, descripcion, activo
         FROM categoria
         WHERE activo = 1
         ORDER BY id_categoria DESC`
    );

    return filas;
}

// Listar categorías activas e inactivas
async function listarAdministracion() {
    const [filas] = await pool.execute(
        `SELECT id_categoria, nombre, descripcion, activo
         FROM categoria
         ORDER BY id_categoria DESC`
    );

    return filas;
}

// Buscar una categoría activa por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_categoria, nombre, descripcion, activo
         FROM categoria
         WHERE id_categoria = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

// Registrar categoría
async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO categoria (nombre, descripcion)
         VALUES (?, ?)`,
        [datos.nombre, datos.descripcion]
    );

    return buscarPorId(resultado.insertId);
}

// Actualizar categoría activa
async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE categoria
         SET nombre = ?, descripcion = ?
         WHERE id_categoria = ? AND activo = 1`,
        [datos.nombre, datos.descripcion, id]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

// Desactivar categoría sin eliminarla
async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE categoria
         SET activo = 0
         WHERE id_categoria = ? AND activo = 1`,
        [id]
    );

    return resultado.affectedRows > 0;
}

// Reactivar categoría
async function reactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE categoria
         SET activo = 1
         WHERE id_categoria = ? AND activo = 0`,
        [id]
    );

    return resultado.affectedRows > 0;
}

module.exports = {
    listar,
    listarAdministracion,
    buscarPorId,
    crear,
    actualizar,
    desactivar,
    reactivar
};
