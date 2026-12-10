
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

import FormularioEmpleado from "./FormularioEmpleado";

import {
    listarEmpleadosAPI,
    crearEmpleadoAPI,
    actualizarEmpleadoAPI,
    cambiarEstadoEmpleadoAPI
} from "../services/empleados.Service";

import { opcionesPaginacion } from "../utils/tablaConfig";

const COLOR = "#1b2430";

function TablaEmpleados() {

    const [empleados, setEmpleados] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [empleadoEditando, setEmpleadoEditando] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);

    // Cargar empleados desde la base de datos
    const cargarEmpleados = async () => {
        setCargando(true);

        try {
            const datos = await listarEmpleadosAPI();
            setEmpleados(datos);
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const abrirFormulario = (empleado = null) => {
        setEmpleadoEditando(empleado);
        setMostrarFormulario(true);
    };

    const cerrarFormulario = () => {
        setMostrarFormulario(false);
        setEmpleadoEditando(null);
    };

    // Registrar o actualizar empleado
    const guardarEmpleado = async (datos) => {

        try {
            if (empleadoEditando) {

                const empleadoActualizado = await actualizarEmpleadoAPI(
                    empleadoEditando.id,
                    datos
                );

                setEmpleados(actuales =>
                    actuales.map(empleado =>
                        empleado.id === empleadoEditando.id
                            ? empleadoActualizado
                            : empleado
                    )
                );

                Swal.fire({
                    title: "Empleado actualizado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                });

            } else {

                const nuevoEmpleado = await crearEmpleadoAPI(datos);

                setEmpleados(actuales => [
                    nuevoEmpleado,
                    ...actuales
                ]);

                Swal.fire({
                    title: "Empleado registrado",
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

    // Desactivar empleado sin quitarlo de la tabla
    const desactivarEmpleado = (empleado) => {

        Swal.fire({
            title: "¿Desactivar empleado?",
            text: `Se desactivará «${empleado.nombre} ${empleado.apellido}»`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        }).then(async (resultado) => {

            if (resultado.isConfirmed) {
                try {
                    await cambiarEstadoEmpleadoAPI(empleado.id, false);

                    setEmpleados(actuales =>
                        actuales.map(item =>
                            item.id === empleado.id
                                ? { ...item, activo: 0 }
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Empleado desactivado",
                        icon: "success",
                        confirmButtonColor: COLOR
                    });

                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    // Reactivar empleado desde la tabla
    const reactivarEmpleado = (empleado) => {

        Swal.fire({
            title: "¿Reactivar empleado?",
            text: `Se volverá a activar «${empleado.nombre} ${empleado.apellido}»`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, reactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: COLOR
        }).then(async (resultado) => {

            if (resultado.isConfirmed) {
                try {
                    await cambiarEstadoEmpleadoAPI(empleado.id, true);

                    setEmpleados(actuales =>
                        actuales.map(item =>
                            item.id === empleado.id
                                ? { ...item, activo: 1 }
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Empleado reactivado",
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
            selector: fila => fila.id,
            sortable: true,
            width: "70px"
        },
        {
            name: "Empleado",
            selector: fila => `${fila.nombre} ${fila.apellido}`,
            sortable: true,
            grow: 2
        },
        {
            name: "Correo",
            selector: fila => fila.correo,
            sortable: true,
            grow: 2
        },
        {
            name: "Teléfono",
            selector: fila => fila.telefono,
            sortable: true
        },
        {
            name: "Cargo",
            selector: fila => fila.cargo,
            sortable: true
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

                        {activo && (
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
                                    onClick={() => desactivarEmpleado(fila)}
                                >
                                    <i className="bi bi-toggle-off"></i>
                                </button>
                            </>
                        )}

                        {!activo && (
                            <button
                                className="btn btn-sm btn-outline-success"
                                title="Reactivar"
                                onClick={() => reactivarEmpleado(fila)}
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

    // Buscar por nombre, correo, cargo y estado
    const texto = busqueda.toLowerCase();

    const empleadosFiltrados = empleados.filter(empleado => {

        const activo = Number(empleado.activo) !== 0;

        return (
            String(empleado.nombre).toLowerCase().includes(texto) ||
            String(empleado.apellido).toLowerCase().includes(texto) ||
            String(empleado.correo).toLowerCase().includes(texto) ||
            String(empleado.telefono).toLowerCase().includes(texto) ||
            String(empleado.cargo).toLowerCase().includes(texto) ||
            (activo ? "activo" : "inactivo").includes(texto)
        );
    });

    return (
        <section className="bk-panel">

            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">

                <div>
                    <h2 className="mb-1">Empleados</h2>

                    <p className="text-secondary mb-0">
                        Administra las cuentas del equipo de trabajo
                    </p>
                </div>

                <button
                    className="btn-nuevo"
                    onClick={() => abrirFormulario()}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nuevo empleado
                </button>

            </div>

            {mostrarFormulario && (
                <div className="card p-4 mb-4">

                    <h5 className="mb-3">
                        {empleadoEditando
                            ? "Editar empleado"
                            : "Registrar empleado"}
                    </h5>

                    <FormularioEmpleado
                        key={empleadoEditando?.id ?? "nuevo"}
                        empleado={empleadoEditando}
                        guardar={guardarEmpleado}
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
                        placeholder="Buscar por nombre, correo, cargo o estado"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>

            </div>

            <DataTable
                columns={columnas}
                data={empleadosFiltrados}
                keyField="id"
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent="Cargando empleados..."
                noDataComponent="No hay empleados registrados"
            />

        </section>
    );
}

export default TablaEmpleados;
