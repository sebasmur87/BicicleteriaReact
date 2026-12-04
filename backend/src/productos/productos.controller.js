
const { z } = require('zod');
const repository = require('./productos.repository');

// Validaciones de los datos del producto
const schema = z.object({
  nombre: z.string().trim().min(2).max(30),
  descripcion: z.string().trim().min(1).max(50),
  precio: z.number().positive().finite().max(99999999.99),
  imagen: z.string().trim().min(1).max(255),
  stock: z.number().int().min(0),
  est_disponibilidad: z.enum(['Disponible', 'No Disponible']),
  id_categoria: z.number().int().positive(),
  id_proveedor: z.number().int().positive()
}).strict();

// Validar ID del producto
function validarId(req, res) {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ mensaje: 'ID inválido' });
    return null;
  }

  return id;
}

// Validar datos recibidos
function validarDatos(req, res) {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    res.status(400).json({
      mensaje: 'Datos del producto inválidos',
      errores: z.flattenError(resultado.error).fieldErrors
    });
    return null;
  }

  return resultado.data;
}

// Listar productos
async function listar(req, res, next) {
  try {
    res.json({
      productos: await repository.listar()
    });
  } catch (error) {
    next(error);
  }
}

// Obtener producto por ID
async function obtener(req, res, next) {
  const id = validarId(req, res);
  if (id === null) return;

  try {
    const producto = await repository.buscarPorId(id);

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json({ producto });
  } catch (error) {
    next(error);
  }
}

// Crear producto
async function crear(req, res, next) {
  const datos = validarDatos(req, res);
  if (!datos) return;

  try {
    res.status(201).json({
      mensaje: 'Producto registrado',
      producto: await repository.crear(datos)
    });
  } catch (error) {
    next(error);
  }
}

// Actualizar producto
async function actualizar(req, res, next) {
  const id = validarId(req, res);
  if (id === null) return;

  const datos = validarDatos(req, res);
  if (!datos) return;

  try {
    const producto = await repository.actualizar(id, datos);

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json({
      mensaje: 'Producto actualizado',
      producto
    });
  } catch (error) {
    next(error);
  }
}

// Desactivar producto
async function desactivar(req, res, next) {
  const id = validarId(req, res);
  if (id === null) return;

  try {
    const desactivado = await repository.desactivar(id);

    if (!desactivado) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json({
      mensaje: 'Producto desactivado'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  desactivar
};
