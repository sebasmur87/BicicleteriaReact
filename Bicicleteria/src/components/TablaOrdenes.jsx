import { useEffect, useState } from 'react';

import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2';

import FormularioOrden from './FormularioOrden';

import {
    listarOrdenesAPI,
    crearOrdenAPI,
    actualizarOrdenAPI,
    cambiarEstadoOrdenAPI
} from '../services/ordenes.Service';

import { opcionesPaginacion } from '../utils/tablaConfig';

function TablaOrdenes() {

    const [ordenes, setOrdenes] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [ordenSeleccionada, setOrdenSeleccionada] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarOrdenes();
    }, []);

    // Consultar órdenes desde la base de datos
    async function cargarOrdenes() {
        try {
            setCargando(true);

            const datos = await listarOrdenesAPI();

            setOrdenes(datos);
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        } finally {
            setCargando(false);
        }
    }

    // Abrir formulario
    function abrirFormulario(orden = null) {
        setOrdenSeleccionada(orden);
        setMostrarFormulario(true);
    }

    // Cerrar formulario
    function cerrarFormulario() {
        setMostrarFormulario(false);
        setOrdenSeleccionada(null);
    }

    // Registrar o actualizar
    async function guardarOrden(datos) {
        try {
            if (ordenSeleccionada) {
                await actualizarOrdenAPI(
                    ordenSeleccionada.id_orden,
                    datos
                );

                Swal.fire(
                    'Actualizado',
                    'La orden se actualizó correctamente',
                    'success'
                );
            } else {
                await crearOrdenAPI(datos);

                Swal.fire(
                    'Registrado',
                    'La orden se registró correctamente',
                    'success'
                );
            }

            cerrarFormulario();

            await cargarOrdenes();

        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    // Activar o desactivar
    async function alternarActivo(fila) {
        const nuevoEstado = Number(fila.activo) === 1 ? 0 : 1;

        const resultado = await Swal.fire({
            title: nuevoEstado ? '¿Activar orden?' : '¿Desactivar orden?',
            text: nuevoEstado
                ? 'La orden volverá a estar activa.'
                : 'La orden dejará de estar activa.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, continuar',
            cancelButtonText: 'Cancelar'
        });

        if (!resultado.isConfirmed) {
            return;
        }

        try {
            await cambiarEstadoOrdenAPI(
                fila.id_orden,
                nuevoEstado
            );

            Swal.fire(
                'Correcto',
                nuevoEstado
                    ? 'Orden activada correctamente'
                    : 'Orden desactivada correctamente',
                'success'
            );

            await cargarOrdenes();

        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    // Filtrar órdenes
    const ordenesFiltradas = ordenes.filter(orden => {
        const texto = `
            ${orden.id_orden}
            ${orden.cliente_nombre}
            ${orden.cliente_apellido}
            ${orden.servicio_nombre}
            ${orden.empleado_nombre}
            ${orden.empleado_apellido}
            ${orden.estado}
        `.toLowerCase();

        return texto.includes(busqueda.toLowerCase());
    });

    const columnas = [
        {
            name: 'ID',
            selector: fila => fila.id_orden,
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
            name: 'Servicio',
            selector: fila => fila.servicio_nombre,
            sortable: true
        },
        {
            name: 'Empleado',
            selector: fila =>
                `${fila.empleado_nombre} ${fila.empleado_apellido}`,
            sortable: true
        },
        {
            name: 'Fecha solicitud',
            selector: fila => String(fila.fecha_solicitud).slice(0, 10),
            sortable: true
        },
        {
            name: 'Fecha entrega',
            selector: fila => fila.fecha_entrega
                ? String(fila.fecha_entrega).slice(0, 10)
                : 'Pendiente',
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
                        title="Editar"
                        onClick={() => abrirFormulario(fila)}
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
                        Órdenes de taller
                    </h4>

                    <p className="text-muted mb-0">
                        Administración de mantenimientos y reparaciones.
                    </p>
                </div>

                <button
                    className="btn btn-success"
                    onClick={() => abrirFormulario()}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nueva orden
                </button>

            </div>

            {mostrarFormulario && (
                <div className="card p-4 mb-4">

                    <h5 className="mb-3">
                        {ordenSeleccionada
                            ? 'Editar orden'
                            : 'Registrar orden'}
                    </h5>

                    <FormularioOrden
                        orden={ordenSeleccionada}
                        onGuardar={guardarOrden}
                        onCancelar={cerrarFormulario}
                    />

                </div>
            )}

            <div className="input-group mb-3 w-100" style={{ maxWidth: '400px' }}>

                <span className="input-group-text">
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar orden..."
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                />

            </div>

            <DataTable
                columns={columnas}
                data={ordenesFiltradas}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent={<p className="p-3">Cargando órdenes...</p>}
                noDataComponent="No hay órdenes registradas."
            />

        </section>
    );
}

export default TablaOrdenes;