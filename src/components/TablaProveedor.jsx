
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";
import FormularioProveedor from "./FormularioProveedor";
import {
    listarProveedoresAPI,
    crearProveedorAPI,
    actualizarProveedorAPI,
    desactivarProveedorAPI
} from "../services/proveedores.Service";
import { opcionesPaginacion } from "../utils/tablaConfig";

const COLOR = "#1b2430";

function TablaProveedores() {
    const [proveedores, setProveedores] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [proveedorEditando, setProveedorEditando] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);

    // Cargar proveedores desde el backend
    useEffect(() => {
        const cargarProveedores = async () => {
            try {
                const datos = await listarProveedoresAPI();
                setProveedores(datos);
            } catch (error) {
                Swal.fire("Error", error.message, "error");
            } finally {
                setCargando(false);
            }
        };

        cargarProveedores();
    }, []);

    const abrirFormulario = (proveedor = null) => {
        setProveedorEditando(proveedor);
        setMostrarFormulario(true);
    };

    const cerrarFormulario = () => {
        setMostrarFormulario(false);
        setProveedorEditando(null);
    };

    // Registrar o actualizar proveedor
    const guardarProveedor = async (datos) => {
        try {
            if (proveedorEditando) {
                const proveedorActualizado = await actualizarProveedorAPI(
                    proveedorEditando.id_proveedor,
                    datos
                );

                setProveedores(actuales =>
                    actuales.map(proveedor =>
                        proveedor.id_proveedor === proveedorEditando.id_proveedor
                            ? proveedorActualizado
                            : proveedor
                    )
                );

                Swal.fire({
                    title: "Proveedor actualizado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                });
            } else {
                const nuevoProveedor = await crearProveedorAPI(datos);

                setProveedores(actuales => [nuevoProveedor, ...actuales]);

                Swal.fire({
                    title: "Proveedor registrado",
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

    // Desactivar proveedor
    const eliminarProveedor = (proveedor) => {
        Swal.fire({
            title: "¿Desactivar proveedor?",
            text: `Se quitará «${proveedor.nombre}» de los proveedores disponibles`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        }).then(async (resultado) => {
            if (resultado.isConfirmed) {
                try {
                    await desactivarProveedorAPI(proveedor.id_proveedor);

                    setProveedores(actuales =>
                        actuales.filter(item =>
                            item.id_proveedor !== proveedor.id_proveedor
                        )
                    );

                    Swal.fire({
                        title: "Proveedor desactivado",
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
            selector: fila => fila.id_proveedor,
            sortable: true,
            width: "70px"
        },
        {
            name: "Proveedor",
            selector: fila => fila.nombre,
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
            sortable: true
        },
        {
            name: "Estado",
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
            name: "Acciones",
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
                        className="btn btn-sm btn-outline-danger"
                        title="Desactivar"
                        onClick={() => eliminarProveedor(fila)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </div>
            ),
            minWidth: "120px"
        }
    ];

    const texto = busqueda.toLowerCase();

    const proveedoresFiltrados = proveedores.filter(proveedor =>
        proveedor.nombre.toLowerCase().includes(texto) ||
        proveedor.telefono.toLowerCase().includes(texto) ||
        proveedor.correo.toLowerCase().includes(texto) ||
        proveedor.direccion.toLowerCase().includes(texto) ||
        proveedor.estado.toLowerCase().includes(texto)
    );

    return (
        <section className="bk-panel">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">Proveedores</h2>
                    <p className="text-secondary mb-0">
                        Administra los proveedores de la bicicletería
                    </p>
                </div>

                <button
                    className="btn-nuevo"
                    onClick={() => abrirFormulario()}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nuevo proveedor
                </button>
            </div>

            {mostrarFormulario && (
                <div className="card p-4 mb-4">
                    <h5 className="mb-3">
                        {proveedorEditando ? "Editar proveedor" : "Registrar proveedor"}
                    </h5>

                    <FormularioProveedor
                        key={proveedorEditando?.id_proveedor ?? "nuevo"}
                        proveedor={proveedorEditando}
                        guardar={guardarProveedor}
                        cancelar={cerrarFormulario}
                    />
                </div>
            )}

            <div className="d-flex justify-content-end mb-3">
                <div className="input-group w-100" style={{ maxWidth: "400px" }}>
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
                data={proveedoresFiltrados}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent="Cargando proveedores..."
                noDataComponent="No hay proveedores registrados"
            />
        </section>
    );
}

export default TablaProveedores;
