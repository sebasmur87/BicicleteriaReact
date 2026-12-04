
const pool = require('../config/db');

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

async function desactivar(id) {
  const [resultado] = await pool.execute(
    'UPDATE producto SET activo = 0 WHERE id_producto = ? AND activo = 1',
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
