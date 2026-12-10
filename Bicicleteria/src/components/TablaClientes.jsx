
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";

import FormularioCliente from "./FormularioCliente";

import {
    listarClientesAdministracionAPI,
    actualizarClienteAPI,
    desactivarClienteAPI,
    reactivarClienteAPI
} from "../services/clientes.Service";

import { opcionesPaginacion } from "../utils/tablaConfig";

const COLOR = "#1b2430";

function TablaClientes() {
    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [clienteEditar, setClienteEditar] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Cargar clientes desde MariaDB
    async function cargarClientes() {
        try {
            setCargando(true);

            const datos = await listarClientesAdministracionAPI();

            setClientes(datos);
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarClientes();
    }, []);

    // Actualizar cliente
    async function guardarCliente(datos) {
        try {
            const clienteActualizado = await actualizarClienteAPI(
                clienteEditar.id,
                datos
            );

            setClientes(actuales =>
                actuales.map(cliente =>
                    cliente.id === clienteEditar.id
                        ? clienteActualizado
                        : cliente
                )
            );

            setClienteEditar(null);

            Swal.fire({
                title: "Cliente actualizado",
                text: "La información se actualizó correctamente",
                icon: "success",
                timer: 1800,
                showConfirmButton: false
            });
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    }

    // Desactivar cliente sin eliminarlo de la tabla
    async function desactivarCliente(cliente) {
        const confirmacion = await Swal.fire({
            title: "¿Desactivar cliente?",
            text: `Se desactivará a ${cliente.nombre} ${cliente.apellido}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        });

        if (!confirmacion.isConfirmed) return;

        try {
            await desactivarClienteAPI(cliente.id);

            setClientes(actuales =>
                actuales.map(item =>
                    item.id === cliente.id
                        ? { ...item, activo: 0 }
                        : item
                )
            );

            if (clienteEditar?.id === cliente.id) {
                setClienteEditar(null);
            }

            Swal.fire({
                title: "Cliente desactivado",
                text: "El cliente permanece registrado en la base de datos",
                icon: "success",
                confirmButtonColor: COLOR
            });
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    }

    // Reactivar cliente
    async function activarCliente(cliente) {
        const confirmacion = await Swal.fire({
            title: "¿Reactivar cliente?",
            text: `Se volverá a activar a ${cliente.nombre} ${cliente.apellido}`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, reactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: COLOR
        });

        if (!confirmacion.isConfirmed) return;

        try {
            const clienteReactivado = await reactivarClienteAPI(cliente.id);

            setClientes(actuales =>
                actuales.map(item =>
                    item.id === cliente.id
                        ? clienteReactivado
                        : item
                )
            );

            Swal.fire({
                title: "Cliente reactivado",
                text: "El cliente vuelve a estar activo",
                icon: "success",
                confirmButtonColor: COLOR
            });
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    }

    // Buscar por nombre, teléfono, correo, dirección y estado
    const texto = busqueda.toLowerCase();

    const clientesFiltrados = clientes.filter(cliente => {
        const nombreCompleto =
            `${cliente.nombre} ${cliente.apellido}`.toLowerCase();

        const estadoRegistro = Number(cliente.activo) === 1
            ? "activo"
            : "inactivo";

        return (
            nombreCompleto.includes(texto) ||
            String(cliente.telefono).toLowerCase().includes(texto) ||
            String(cliente.correo).toLowerCase().includes(texto) ||
            String(cliente.direccion).toLowerCase().includes(texto) ||
            estadoRegistro.includes(texto)
        );
    });

    const columnas = [
        {
            name: "ID",
            selector: fila => fila.id,
            sortable: true,
            width: "75px"
        },
        {
            name: "Nombre",
            selector: fila => `${fila.nombre} ${fila.apellido}`,
            sortable: true,
            grow: 2
        },
        {
            name: "Teléfono",
            selector: fila => fila.telefono,
            sortable: true
        },
        {
            name: "Correo",
            selector: fila => fila.correo,
            sortable: true,
            grow: 2
        },
        {
            name: "Dirección",
            selector: fila => fila.direccion,
            sortable: true,
            grow: 2
        },
        {
            name: "Registro",
            selector: fila =>
                Number(fila.activo) === 1 ? "Activo" : "Inactivo",
            sortable: true,
            cell: fila => {
                const activo = Number(fila.activo) === 1;

                return (
                    <span className={`bk-status ${
                        activo ? "lista" : "cancelada"
                    }`}>
                        {activo ? "Activo" : "Inactivo"}
                    </span>
                );
            }
        },
        {
            name: "Acciones",
            cell: fila => {
                const activo = Number(fila.activo) === 1;

                return (
                    <div className="d-flex gap-2">
                        {activo ? (
                            <>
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
                                    onClick={() => desactivarCliente(fila)}
                                >
                                    <i className="bi bi-trash"></i>
                                </button>
                            </>
                        ) : (
                            <button
                                className="btn btn-sm btn-outline-success"
                                title="Reactivar"
                                onClick={() => activarCliente(fila)}
                            >
                                <i className="bi bi-arrow-counterclockwise"></i>
                            </button>
                        )}
                    </div>
                );
            },
            minWidth: "120px"
        }
    ];

    return (
        <section className="bk-panel">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">Clientes</h2>

                    <p className="text-secondary mb-0">
                        Administra la información de los clientes registrados
                    </p>
                </div>
            </div>

            {clienteEditar && (
                <div className="card p-4 mb-4">
                    <h5 className="mb-3">Editar cliente</h5>

                    <FormularioCliente
                        key={clienteEditar.id}
                        cliente={clienteEditar}
                        guardar={guardarCliente}
                        cancelar={() => setClienteEditar(null)}
                    />
                </div>
            )}

            <div className="d-flex justify-content-end mb-3">
                <div
                    className="input-group w-100"
                    style={{ maxWidth: "400px" }}
                >
                    <span className="input-group-text">
                        <i className="bi bi-search" aria-hidden="true"></i>
                    </span>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Buscar por nombre, teléfono, correo o estado"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
            </div>

            <DataTable
                columns={columnas}
                data={clientesFiltrados}
                progressPending={cargando}
                progressComponent="Cargando clientes..."
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                noDataComponent="No hay clientes registrados"
            />
        </section>
    );
}

export default TablaClientes;
