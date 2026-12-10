
const repository = require('./detalleVenta.repository');

// Listar todos los detalles
async function listarTodos(req, res) {

    try {

        const detalles = await repository.listarTodos();

        return res.status(200).json(detalles);

    } catch (error) {

        console.error('Error al listar detalles de venta:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los detalles de venta.'
        });
    }
}

// Listar detalles de una venta específica
async function listarPorVenta(req, res) {

    try {

        const idVenta = Number(req.params.id);

        if (!Number.isInteger(idVenta) || idVenta <= 0) {

            return res.status(400).json({
                mensaje: 'El ID de la venta no es válido.'
            });
        }

        const detalles = await repository.listarPorVenta(idVenta);

        return res.status(200).json(detalles);

    } catch (error) {

        console.error('Error al consultar detalle de venta:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los detalles de la venta.'
        });
    }
}

module.exports = {
    listarTodos,
    listarPorVenta
};
