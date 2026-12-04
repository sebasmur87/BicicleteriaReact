const pool = require('../config/db');

async function listar() {
    const [filas] = await pool.execute(
        `SELECT c.id, c.nombre, c.apellido, c.telefono,
                c.correo, c.direccion
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE c.activo = 1 AND r.nombre = 'cliente'
         ORDER BY c.id DESC`
    );

    return filas;
}

async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT c.id, c.nombre, c.apellido, c.telefono,
                c.correo, c.direccion
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE c.id = ? AND c.activo = 1
         AND r.nombre = 'cliente'`,
        [id]
    );

    return filas[0] || null;
}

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

module.exports = {
    listar,
    buscarPorId,
    actualizar,
    desactivar
};