
const pool = require('../config/db');

// Listar solamente proveedores activos
async function listar() {
    const [filas] = await pool.execute(
        `SELECT id_proveedor, nombre, telefono, correo, direccion,
                estado, activo
         FROM proveedor
         WHERE activo = 1
         ORDER BY id_proveedor DESC`
    );

    return filas;
}

// Listar todos los proveedores para la administración
async function listarAdministracion() {
    const [filas] = await pool.execute(
        `SELECT id_proveedor, nombre, telefono, correo, direccion,
                estado, activo
         FROM proveedor
         ORDER BY id_proveedor DESC`
    );

    return filas;
}

// Buscar proveedor activo por ID
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT id_proveedor, nombre, telefono, correo, direccion,
                estado, activo
         FROM proveedor
         WHERE id_proveedor = ? AND activo = 1`,
        [id]
    );

    return filas[0] || null;
}

// Registrar proveedor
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

// Actualizar proveedor activo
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

// Desactivar sin eliminar físicamente
async function desactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE proveedor
         SET activo = 0
         WHERE id_proveedor = ? AND activo = 1`,
        [id]
    );

    return resultado.affectedRows > 0;
}

// Reactivar proveedor
async function reactivar(id) {
    const [resultado] = await pool.execute(
        `UPDATE proveedor
         SET activo = 1
         WHERE id_proveedor = ? AND activo = 0`,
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
