
const pool = require('../config/db');

// Listar empleados activos e inactivos.
async function listar() {
    const [filas] = await pool.execute(
        `SELECT
            c.id,
            c.nombre,
            c.apellido,
            c.telefono,
            c.correo,
            c.direccion,
            c.cargo,
            c.activo
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE r.nombre = 'empleado'
         ORDER BY c.id DESC`
    );

    return filas;
}

// Buscar empleado por su ID.
async function buscarPorId(id) {
    const [filas] = await pool.execute(
        `SELECT
            c.id,
            c.nombre,
            c.apellido,
            c.telefono,
            c.correo,
            c.direccion,
            c.cargo,
            c.activo
         FROM cliente c
         JOIN rol r ON r.id = c.rol_id
         WHERE c.id = ?
         AND r.nombre = 'empleado'`,
        [id]
    );

    return filas[0] || null;
}

// Buscar correo para evitar duplicados.
async function buscarPorCorreo(correo, idExcluir = null) {
    let consulta = `
        SELECT c.id
        FROM cliente c
        WHERE c.correo = ?
    `;

    const parametros = [correo];

    if (idExcluir !== null) {
        consulta += ' AND c.id <> ?';
        parametros.push(idExcluir);
    }

    const [filas] = await pool.execute(consulta, parametros);

    return filas[0] || null;
}

// Obtener el ID del rol empleado.
async function obtenerRolEmpleado() {
    const [filas] = await pool.execute(
        `SELECT id
         FROM rol
         WHERE nombre = 'empleado'`
    );

    return filas[0] || null;
}

// Registrar empleado.
async function crear(datos) {
    const [resultado] = await pool.execute(
        `INSERT INTO cliente (
            nombre,
            apellido,
            telefono,
            correo,
            direccion,
            password_hash,
            rol_id,
            cargo,
            activo
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [
            datos.nombre,
            datos.apellido,
            datos.telefono,
            datos.correo,
            datos.direccion,
            datos.passwordHash,
            datos.rolId,
            datos.cargo
        ]
    );

    return buscarPorId(resultado.insertId);
}

// Actualizar empleado.
async function actualizar(id, datos) {
    let consulta = `
        UPDATE cliente c
        JOIN rol r ON r.id = c.rol_id
        SET
            c.nombre = ?,
            c.apellido = ?,
            c.telefono = ?,
            c.correo = ?,
            c.direccion = ?,
            c.cargo = ?
    `;

    const parametros = [
        datos.nombre,
        datos.apellido,
        datos.telefono,
        datos.correo,
        datos.direccion,
        datos.cargo
    ];

    if (datos.passwordHash) {
        consulta += ', c.password_hash = ?';
        parametros.push(datos.passwordHash);
    }

    consulta += `
        WHERE c.id = ?
        AND r.nombre = 'empleado'
    `;

    parametros.push(id);

    const [resultado] = await pool.execute(consulta, parametros);

    return resultado.affectedRows ? buscarPorId(id) : null;
}

// Activar o desactivar empleado.
async function cambiarEstado(id, activo) {
    const [resultado] = await pool.execute(
        `UPDATE cliente c
         JOIN rol r ON r.id = c.rol_id
         SET c.activo = ?
         WHERE c.id = ?
         AND r.nombre = 'empleado'`,
        [activo ? 1 : 0, id]
    );

    return resultado.affectedRows ? buscarPorId(id) : null;
}

module.exports = {
    listar,
    buscarPorId,
    buscarPorCorreo,
    obtenerRolEmpleado,
    crear,
    actualizar,
    cambiarEstado
};
