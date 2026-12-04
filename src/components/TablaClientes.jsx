
import { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2';

import FormularioCliente from './FormularioCliente';

import {
    listarClientesAPI,
    actualizarClienteAPI,
    desactivarClienteAPI
} from '../services/clientes.Service';

function TablaClientes() {
    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [clienteEditar, setClienteEditar] = useState(null);
    const [cargando, setCargando] = useState(true);

    async function cargarClientes() {
        try {
            setCargando(true);
            const datos = await listarClientesAPI();
            setClientes(datos);
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarClientes();
    }, []);

    async function guardarCliente(datos) {
        try {
            await actualizarClienteAPI(clienteEditar.id, datos);

            Swal.fire('Actualizado', 'Cliente actualizado correctamente', 'success');

            setClienteEditar(null);
            cargarClientes();
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    async function desactivarCliente(id) {
        const confirmacion = await Swal.fire({
            title: '¿Desactivar cliente?',
            text: 'El cliente ya no aparecerá en el listado de activos.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, desactivar',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) return;

        try {
            await desactivarClienteAPI(id);

            Swal.fire('Desactivado', 'Cliente desactivado correctamente', 'success');

            cargarClientes();
        } catch (error) {
            Swal.fire('Error', error.message, 'error');
        }
    }

    const clientesFiltrados = clientes.filter((cliente) =>
        `${cliente.nombre} ${cliente.apellido} ${cliente.telefono} ${cliente.correo} ${cliente.direccion}`
            .toLowerCase()
            .includes(busqueda.toLowerCase())
    );

    const columnas = [
        {
            name: 'Nombre',
            selector: fila => `${fila.nombre} ${fila.apellido}`,
            sortable: true
        },
        {
            name: 'Teléfono',
            selector: fila => fila.telefono,
            sortable: true
        },
        {
            name: 'Correo',
            selector: fila => fila.correo,
            sortable: true
        },
        {
            name: 'Dirección',
            selector: fila => fila.direccion,
            sortable: true
        },
        {
            name: 'Acciones',
            cell: fila => (
                <div className="d-flex gap-2">
                    <button
                        className="btn btn-sm btn-outline-primary"
                        title="Editar"
                        onClick={() => setClienteEditar(fila)}
                    >
                        <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                        className="btn btn-sm btn-outline-danger"
                        title="Desactivar"
                        onClick={() => desactivarCliente(fila.id)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </div>
            ),
            minWidth: '120px'
        }
    ];

    if (clienteEditar) {
        return (
            <div>
                <h4 className="mb-3">Editar cliente</h4>

                <FormularioCliente
                    cliente={clienteEditar}
                    guardar={guardarCliente}
                    cancelar={() => setClienteEditar(null)}
                />
            </div>
        );
    }

    return (
        <div>
            <div className="mb-3">
                <h4>Clientes registrados</h4>
                <p>Administra la información de los clientes de la bicicletería.</p>
            </div>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Buscar por nombre, teléfono, correo o dirección..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />

            <DataTable
                columns={columnas}
                data={clientesFiltrados}
                progressPending={cargando}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20]}
                highlightOnHover
                responsive
                noDataComponent="No hay clientes registrados"
            />
        </div>
    );
}

export default TablaClientes;
