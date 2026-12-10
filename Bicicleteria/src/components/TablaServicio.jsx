
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

import FormularioServicio from "./FormularioServicio";

import {
    listarServiciosAPI,
    crearServicioAPI,
    actualizarServicioAPI,
    desactivarServicioAPI,
    reactivarServicioAPI
} from "../services/servicios.Service";

import { opcionesPaginacion } from "../utils/tablaConfig";

const COLOR = "#1b2430";

function TablaServicios({ esAdmin = true }) {
    const [servicios, setServicios] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [servicioEditar, setServicioEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);

    // Cargar servicios desde MariaDB
    const cargarServicios = async () => {
        setCargando(true);

        try {
            const datos = await listarServiciosAPI(esAdmin);
            setServicios(datos);
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarServicios();
    }, [esAdmin]);

    const abrirFormulario = (servicio = null) => {
        setServicioEditar(servicio);
        setMostrarFormulario(true);
    };

    const cerrarFormulario = () => {
        setServicioEditar(null);
        setMostrarFormulario(false);
    };

    // Registrar o actualizar servicio
    const guardarServicio = async (datos) => {
        try {
            if (servicioEditar) {
                const servicioActualizado = await actualizarServicioAPI(
                    servicioEditar.id_servicio,
                    datos
                );

                setServicios(actuales =>
                    actuales.map(servicio =>
                        servicio.id_servicio === servicioEditar.id_servicio
                            ? servicioActualizado
                            : servicio
                    )
                );

                Swal.fire({
                    title: "Servicio actualizado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                });
            } else {
                const nuevoServicio = await crearServicioAPI(datos);

                setServicios(actuales => [
                    nuevoServicio,
                    ...actuales
                ]);

                Swal.fire({
                    title: "Servicio registrado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                });
            }

            cerrarFormulario();
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    };

    // Desactivar servicio sin quitarlo de la tabla
    const desactivarServicio = (servicio) => {
        Swal.fire({
            title: "¿Desactivar servicio?",
            text: `Se desactivará «${servicio.nombre}»`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        }).then(async (resultado) => {
            if (resultado.isConfirmed) {
                try {
                    await desactivarServicioAPI(servicio.id_servicio);

                    setServicios(actuales =>
                        actuales.map(item =>
                            item.id_servicio === servicio.id_servicio
                                ? { ...item, activo: 0 }
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Servicio desactivado",
                        icon: "success",
                        confirmButtonColor: COLOR
                    });
                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    // Reactivar servicio desde la tabla
    const reactivarServicio = (servicio) => {
        Swal.fire({
            title: "¿Reactivar servicio?",
            text: `Se volverá a activar «${servicio.nombre}»`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, reactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: COLOR
        }).then(async (resultado) => {
            if (resultado.isConfirmed) {
                try {
                    const servicioReactivado = await reactivarServicioAPI(
                        servicio.id_servicio
                    );

                    setServicios(actuales =>
                        actuales.map(item =>
                            item.id_servicio === servicio.id_servicio
                                ? servicioReactivado
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Servicio reactivado",
                        icon: "success",
                        confirmButtonColor: COLOR
                    });
                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    const columnas = [
        {
            name: "ID",
            selector: fila => fila.id_servicio,
            sortable: true,
            width: "70px"
        },
        {
            name: "Servicio",
            selector: fila => fila.nombre,
            sortable: true,
            grow: 2
        },
        {
            name: "Descripción",
            selector: fila => fila.descripcion,
            sortable: true,
            grow: 2,
            wrap: true
        },
        {
            name: "Precio",
            selector: fila => Number(fila.precio),
            format: fila =>
                `$${Number(fila.precio).toLocaleString("es-CO")}`,
            sortable: true
        },
        {
            name: "Tiempo estimado",
            selector: fila => fila.tiempo_estimado,
            sortable: true
        },
        {
            name: "Disponibilidad",
            selector: fila => fila.estado,
            sortable: true,
            cell: fila => {
                const clase = fila.estado === "Disponible"
                    ? "lista"
                    : "cancelada";

                return (
                    <span className={`bk-status ${clase}`}>
                        {fila.estado}
                    </span>
                );
            }
        },
        {
            name: "Estado del registro",
            selector: fila => Number(fila.activo) === 0
                ? "Inactivo"
                : "Activo",
            sortable: true,
            cell: fila => {
                const activo = Number(fila.activo) !== 0;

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
                const activo = Number(fila.activo) !== 0;

                return (
                    <div className="d-flex gap-2">
                        {esAdmin && activo && (
                            <>
                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    title="Editar"
                                    onClick={() => abrirFormulario(fila)}
                                >
                                    <i className="bi bi-pencil-square"></i>
                                </button>

                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    title="Desactivar"
                                    onClick={() => desactivarServicio(fila)}
                                >
                                    <i className="bi bi-toggle-off"></i>
                                </button>
                            </>
                        )}

                        {esAdmin && !activo && (
                            <button
                                className="btn btn-sm btn-outline-success"
                                title="Reactivar"
                                onClick={() => reactivarServicio(fila)}
                            >
                                <i className="bi bi-arrow-counterclockwise"></i>
                                {" "}Reactivar
                            </button>
                        )}
                    </div>
                );
            },
            minWidth: "150px"
        }
    ];

    // Buscar por nombre, descripción y estados
    const texto = busqueda.toLowerCase();

    const serviciosFiltrados = servicios.filter(servicio => {
        const activo = Number(servicio.activo) !== 0;

        return (
            String(servicio.nombre).toLowerCase().includes(texto) ||
            String(servicio.descripcion).toLowerCase().includes(texto) ||
            String(servicio.estado).toLowerCase().includes(texto) ||
            String(servicio.tiempo_estimado).toLowerCase().includes(texto) ||
            (activo ? "activo" : "inactivo").includes(texto)
        );
    });

    return (
        <section className="bk-panel">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">Servicios</h2>

                    <p className="text-secondary mb-0">
                        Administra los servicios de la bicicletería
                    </p>
                </div>

                {esAdmin && (
                    <button
                        className="btn-nuevo"
                        onClick={() => abrirFormulario()}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Nuevo servicio
                    </button>
                )}
            </div>

            {esAdmin && mostrarFormulario && (
                <div className="card p-4 mb-4">
                    <h5 className="mb-3">
                        {servicioEditar
                            ? "Editar servicio"
                            : "Registrar servicio"}
                    </h5>

                    <FormularioServicio
                        key={servicioEditar?.id_servicio ?? "nuevo"}
                        servicio={servicioEditar}
                        guardar={guardarServicio}
                        cancelar={cerrarFormulario}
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
                        placeholder="Buscar por nombre, descripción o estado"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
            </div>

            <DataTable
                columns={columnas}
                data={serviciosFiltrados}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent="Cargando servicios..."
                noDataComponent="No hay servicios registrados"
            />
        </section>
    );
}

export default TablaServicios;
