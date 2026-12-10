
const pool = require('../config/db');

// Listar servicios activos
async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_servicio, nombre, descripcion, precio,
                tiempo_estimado, estado, activo
         FROM servicio
         WHERE activo = 1
         ORDER BY id_servicio DESC`
    );

    return filas;
}

// Listar todos los servicios para el administrador
async function listarAdministracion() {
    const [filas] = await pool.execute(
        `SELECT id_servicio, nombre, descripcion, precio,
                tiempo_estimado, estado, activo
         FROM servicio
         ORDER BY id_servicio DESC`
    );

    return filas;
}

// Buscar un servicio activo por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_servicio, nombre, descripcion, precio,
                tiempo_estimado, estado, activo
         FROM servicio
         WHERE id_servicio = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

// Registrar servicio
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

// Actualizar servicio activo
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

// Desactivar servicio sin eliminarlo
async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE servicio
         SET activo = 0
         WHERE id_servicio = ? AND activo = 1`,
        [id]
    );

    return resultado.affectedRows > 0;
}

// Reactivar servicio
async function reactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE servicio
         SET activo = 1
         WHERE id_servicio = ? AND activo = 0`,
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
