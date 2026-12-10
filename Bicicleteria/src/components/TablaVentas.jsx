import { useEffect, useState } from 'react';
import TablaDetalleVenta from './TablaDetalleVenta';

import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2';

import {
    listarVentasAPI,
    actualizarEstadoVentaAPI,
    cambiarActivoVentaAPI
} from '../services/ventas.Service';

import { opcionesPaginacion } from '../utils/tablaConfig';

function TablaVentas() {

    const [ventas, setVentas] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarVentas();
    }, []);

    // Consultar ventas
    async function cargarVentas() {
        try {
            setCargando(true);

            const datos = await listarVentasAPI();

            setVentas(datos);

        } catch (error) {
            Swal.fire('Error', error.message, 'error');

        } finally {
            setCargando(false);
        }
    }

    // Cambiar estado de venta
    async function cambiarEstado(fila) {

        const estados = [
            'Pendiente',
            'Pagada',
            'Cancelada'
        ];

        const resultado = await Swal.fire({
            title: 'Actualizar estado de venta',
            input: 'select',
            inputOptions: {
                Pendiente: 'Pendiente',
                Pagada: 'Pagada',
                Cancelada: 'Cancelada'
            },
            inputValue: fila.estado,
            showCancelButton: true,
            confirmButtonText: 'Actualizar',
            cancelButtonText: 'Cancelar',
            inputValidator: valor => {
                if (!estados.includes(valor)) {
                    return 'Selecciona un estado válido';
                }
            }
        });

        if (!resultado.isConfirmed) {
            return;
        }

        try {
            await actualizarEstadoVentaAPI(
                fila.id_venta,
                resultado.value
            );

            Swal.fire(
                'Actualizado',
                'El estado de la venta fue actualizado',
                'success'
            );

            await cargarVentas();

        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    // Activar o desactivar venta
    async function alternarActivo(fila) {

        const nuevoEstado = Number(fila.activo) === 1 ? 0 : 1;

        const resultado = await Swal.fire({
            title: nuevoEstado
                ? '¿Activar venta?'
                : '¿Desactivar venta?',

            text: nuevoEstado
                ? 'La venta volverá a estar activa.'
                : 'La venta dejará de estar activa.',

            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, continuar',
            cancelButtonText: 'Cancelar'
        });

        if (!resultado.isConfirmed) {
            return;
        }

        try {
            await cambiarActivoVentaAPI(
                fila.id_venta,
                nuevoEstado
            );

            Swal.fire(
                'Correcto',
                'El estado de la venta fue actualizado',
                'success'
            );

            await cargarVentas();

        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    // Buscar ventas
    const ventasFiltradas = ventas.filter(venta => {

        const texto = `
            ${venta.id_venta}
            ${venta.cliente_nombre}
            ${venta.cliente_apellido}
            ${venta.estado}
            ${venta.total}
        `.toLowerCase();

        return texto.includes(busqueda.toLowerCase());
    });

    // Columnas
    const columnas = [

        {
            name: 'ID',
            selector: fila => fila.id_venta,
            sortable: true,
            width: '80px'
        },

        {
            name: 'Cliente',
            selector: fila =>
                `${fila.cliente_nombre} ${fila.cliente_apellido}`,
            sortable: true
        },

        {
            name: 'Fecha',
            selector: fila =>
                new Date(fila.fecha).toLocaleString('es-CO'),
            sortable: true
        },

        {
            name: 'Total',
            selector: fila =>
                `$${Number(fila.total).toLocaleString('es-CO')}`,
            sortable: true
        },

        {
            name: 'Estado',
            cell: fila => (
                <span className="badge bg-secondary">
                    {fila.estado}
                </span>
            ),
            sortable: true
        },

        {
            name: 'Activo',
            cell: fila => (
                <span className={
                    Number(fila.activo) === 1
                        ? 'bk-status lista'
                        : 'bk-status cancelada'
                }>
                    {Number(fila.activo) === 1
                        ? 'Activo'
                        : 'Inactivo'}
                </span>
            )
        },

        {
            name: 'Acciones',
            cell: fila => (
                <div className="d-flex gap-2">

                    <button
                        className="btn btn-sm btn-outline-primary"
                        title="Actualizar estado"
                        onClick={() => cambiarEstado(fila)}
                    >
                        <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                        className={
                            Number(fila.activo) === 1
                                ? 'btn btn-sm btn-outline-danger'
                                : 'btn btn-sm btn-outline-success'
                        }
                        title={
                            Number(fila.activo) === 1
                                ? 'Desactivar'
                                : 'Activar'
                        }
                        onClick={() => alternarActivo(fila)}
                    >
                        <i className={
                            Number(fila.activo) === 1
                                ? 'bi bi-toggle-off'
                                : 'bi bi-toggle-on'
                        }></i>
                    </button>

                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
            width: '120px'
        }

    ];

    return (

        <section className="bk-panel">

            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                <div>
                    <h4 className="mb-1">
                        Gestión de ventas
                    </h4>

                    <p className="text-muted mb-0">
                        Consulta y administración de ventas.
                    </p>
                </div>

            </div>

            <div
                className="input-group mb-3 w-100"
                style={{ maxWidth: '400px' }}
            >

                <span className="input-group-text">
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar venta..."
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                />

            </div>

            <DataTable
                columns={columnas}
                data={ventasFiltradas}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent={
                    <p className="p-3">
                        Cargando ventas...
                    </p>
                }
                noDataComponent="No hay ventas registradas."
            />

        </section>

    );
}

export default TablaVentas;