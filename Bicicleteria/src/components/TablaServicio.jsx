
import { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2';

import FormularioServicio from './FormularioServicio';

import {
    listarServiciosAPI,
    crearServicioAPI,
    actualizarServicioAPI,
    desactivarServicioAPI
} from '../services/servicios.Service';

function TablaServicios() {
    const [servicios, setServicios] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [servicioEditar, setServicioEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);

    async function cargarServicios() {
        try {
            setCargando(true);
            const datos = await listarServiciosAPI();
            setServicios(datos);
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarServicios();
    }, []);

    async function guardarServicio(datos) {
        try {
            if (servicioEditar) {
                await actualizarServicioAPI(servicioEditar.id_servicio, datos);

                Swal.fire(
                    'Actualizado',
                    'Servicio actualizado correctamente',
                    'success'
                );
            } else {
                await crearServicioAPI(datos);

                Swal.fire(
                    'Registrado',
                    'Servicio registrado correctamente',
                    'success'
                );
            }

            setServicioEditar(null);
            setMostrarFormulario(false);
            cargarServicios();
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    async function desactivarServicio(id) {
        const confirmacion = await Swal.fire({
            title: '¿Desactivar servicio?',
            text: 'El servicio dejará de aparecer en el listado de activos.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, desactivar',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) return;

        try {
            await desactivarServicioAPI(id);

            Swal.fire(
                'Desactivado',
                'Servicio desactivado correctamente',
                'success'
            );

            cargarServicios();
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    const serviciosFiltrados = servicios.filter((servicio) =>
        `${servicio.nombre} ${servicio.descripcion} ${servicio.estado} ${servicio.tiempo_estimado}`
            .toLowerCase()
            .includes(busqueda.toLowerCase())
    );

    const columnas = [
        {
            name: 'Nombre',
            selector: fila => fila.nombre,
            sortable: true
        },
        {
            name: 'Descripción',
            selector: fila => fila.descripcion,
            sortable: true,
            wrap: true
        },
        {
            name: 'Precio',
            selector: fila => Number(fila.precio),
            format: fila => `$${Number(fila.precio).toLocaleString('es-CO')}`,
            sortable: true
        },
        {
            name: 'Tiempo estimado',
            selector: fila => fila.tiempo_estimado,
            sortable: true
        },
        {
            name: 'Estado',
            selector: fila => fila.estado,
            sortable: true
        },
        {
            name: 'Acciones',
            cell: fila => (
                <div className="d-flex gap-2">
                    <button
                        className="btn btn-sm btn-outline-primary"
                        title="Editar"
                        onClick={() => {
                            setServicioEditar(fila);
                            setMostrarFormulario(true);
                        }}
                    >
                        <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                        className="btn btn-sm btn-outline-danger"
                        title="Desactivar"
                        onClick={() => desactivarServicio(fila.id_servicio)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </div>
            ),
            minWidth: '120px'
        }
    ];

    if (mostrarFormulario) {
        return (
            <div>
                <h4 className="mb-3">
                    {servicioEditar ? 'Editar servicio' : 'Registrar servicio'}
                </h4>

                <FormularioServicio
                    servicio={servicioEditar}
                    guardar={guardarServicio}
                    cancelar={() => {
                        setServicioEditar(null);
                        setMostrarFormulario(false);
                    }}
                />
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h4>Servicios registrados</h4>
                    <p>Administra los servicios de la bicicletería.</p>
                </div>

                <button
                    className="btn"
                    style={{
                        backgroundColor: '#1b2430',
                        color: 'white',
                        border: 'none'
                    }}
                    onClick={() => {
                        setServicioEditar(null);
                        setMostrarFormulario(true);
                    }}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nuevo servicio
                </button>
            </div>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Buscar por nombre, descripción o estado..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />

            <DataTable
                columns={columnas}
                data={serviciosFiltrados}
                progressPending={cargando}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20]}
                highlightOnHover
                responsive
                noDataComponent="No hay servicios registrados"
            />
        </div>
    );
}

export default TablaServicios;
