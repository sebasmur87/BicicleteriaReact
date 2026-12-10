
const pool = require('../config/db');

// Listar solamente clientes activos
async function listar() {
    const [filas] = await pool.execute(
        `SELECT c.id, c.nombre, c.apellido, c.telefono,
                c.correo, c.direccion, c.activo
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE c.activo = 1 AND r.nombre = 'cliente'
         ORDER BY c.id DESC`
    );

    return filas;
}

// Listar todos los clientes para la administración
async function listarAdministracion() {
    const [filas] = await pool.execute(
        `SELECT c.id, c.nombre, c.apellido, c.telefono,
                c.correo, c.direccion, c.activo
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE r.nombre = 'cliente'
         ORDER BY c.id DESC`
    );

    return filas;
}

// Buscar un cliente activo por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT c.id, c.nombre, c.apellido, c.telefono,
                c.correo, c.direccion, c.activo
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE c.id = ? AND c.activo = 1
         AND r.nombre = 'cliente'`,
        [id]
    );

    return filas[0] || null;
}

// Actualizar información de un cliente activo
async function actualizar(id, datos) {
    const [resultado] = await pool.execute(
        `UPDATE cliente c
         JOIN rol r ON r.id = c.rol_id
         SET c.nombre = ?, c.apellido = ?, c.telefono = ?,
             c.correo = ?, c.direccion = ?
         WHERE c.id = ? AND c.activo = 1
         AND r.nombre = 'cliente'`,
        [
            datos.nombre,
            datos.apellido,
            datos.telefono,
            datos.correo,
            datos.direccion,
            id
        ]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

// Desactivar cliente sin eliminarlo físicamente
async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE cliente c
         JOIN rol r ON r.id = c.rol_id
         SET c.activo = 0
         WHERE c.id = ? AND c.activo = 1
         AND r.nombre = 'cliente'`,
        [id]
    );

    return resultado.affectedRows > 0;
}

// Reactivar cliente
async function reactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE cliente c
         JOIN rol r ON r.id = c.rol_id
         SET c.activo = 1
         WHERE c.id = ? AND c.activo = 0
         AND r.nombre = 'cliente'`,
        [id]
    );

    return resultado.affectedRows > 0;
}

module.exports = {
    listar,
    listarAdministracion,
    buscarPorId,
    actualizar,
    desactivar,
    reactivar
};
