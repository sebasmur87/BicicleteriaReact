
import { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2';

import { listarTodosDetalleVentaAPI } from '../services/detalleVenta.Service';
import { opcionesPaginacion } from '../utils/tablaConfig';

function TablaDetalleVenta() {

    const [detalles, setDetalles] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        cargarDetalles();
    }, []);

    async function cargarDetalles() {

        try {

            setCargando(true);
            setError('');

            const datos = await listarTodosDetalleVentaAPI();

            setDetalles(datos);

        } catch (error) {

            console.error('Error al cargar detalles:', error);

            setError(error.message);

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.message
            });

        } finally {

            setCargando(false);
        }
    }

    function formatoPrecio(valor) {

        return Number(valor || 0).toLocaleString('es-CO', {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 0
        });
    }

    const columnas = [

        {
            name: 'ID Detalle',
            selector: fila => fila.id_detalle,
            sortable: true,
            width: '110px'
        },

        {
            name: 'ID Venta',
            selector: fila => fila.id_venta,
            sortable: true,
            width: '110px'
        },

        {
            name: 'ID Producto',
            selector: fila => fila.id_producto,
            sortable: true,
            width: '120px'
        },

        {
            name: 'Producto',
            selector: fila => fila.producto,
            sortable: true,
            grow: 2
        },

        {
            name: 'Cantidad',
            selector: fila => fila.cantidad,
            sortable: true,
            center: true
        },

        {
            name: 'Precio unitario',
            selector: fila => formatoPrecio(fila.precio_unitario),
            sortable: true,
            right: true
        },

        {
            name: 'Subtotal',
            selector: fila => formatoPrecio(fila.subtotal),
            sortable: true,
            right: true
        }

    ];

    const totalGeneral = detalles.reduce(
        (acumulado, fila) => {
            return acumulado + Number(fila.subtotal || 0);
        },
        0
    );

    return (

        <div className="bk-panel">

            <div className="d-flex justify-content-between align-items-center mb-3">

                <div>
                    <h4 className="mb-1">
                        Detalle de ventas
                    </h4>

                    <small className="text-muted">
                        Consulta de productos registrados en las ventas
                    </small>
                </div>

                <button
                    type="button"
                    className="btn btn-success"
                    onClick={cargarDetalles}
                    disabled={cargando}
                >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Actualizar
                </button>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <DataTable
                columns={columnas}
                data={detalles}
                progressPending={cargando}
                progressComponent={
                    <div className="p-3">
                        Cargando detalles de ventas...
                    </div>
                }
                pagination
                paginationComponentOptions={opcionesPaginacion}
                noDataComponent="No hay detalles de ventas registrados."
                responsive
                striped
                highlightOnHover
            />

            {!cargando && !error && (

                <div className="d-flex justify-content-between align-items-center mt-3">

                    <strong>
                        Registros encontrados: {detalles.length}
                    </strong>

                    <strong>
                        Total de los detalles: {formatoPrecio(totalGeneral)}
                    </strong>

                </div>

            )}

        </div>
    );
}

export default TablaDetalleVenta;
