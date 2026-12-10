
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";
import FormularioCategoria from "./FormularioCategorias";

import {
    listarCategoriasAdministracionAPI,
    crearCategoriaAPI,
    actualizarCategoriaAPI,
    desactivarCategoriaAPI,
    reactivarCategoriaAPI
} from "../services/categorias.Service";

import { opcionesPaginacion } from "../utils/tablaConfig";

const COLOR = "#1b2430";

function TablaCategorias() {

    const [categorias, setCategorias] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [categoriaEditando, setCategoriaEditando] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);

    // Cargar categorías desde MariaDB
    const cargarCategorias = async () => {
        setCargando(true);

        try {
            const datos = await listarCategoriasAdministracionAPI();
            setCategorias(datos);
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarCategorias();
    }, []);

    const abrirFormulario = (categoria = null) => {
        setCategoriaEditando(categoria);
        setMostrarFormulario(true);
    };

    const cerrarFormulario = () => {
        setMostrarFormulario(false);
        setCategoriaEditando(null);
    };

    // Registrar o actualizar categoría
    const guardarCategoria = async (datos) => {
        try {
            if (categoriaEditando) {

                const categoriaActualizada = await actualizarCategoriaAPI(
                    categoriaEditando.id_categoria,
                    datos
                );

                setCategorias(actuales =>
                    actuales.map(categoria =>
                        categoria.id_categoria === categoriaEditando.id_categoria
                            ? categoriaActualizada
                            : categoria
                    )
                );

                Swal.fire({
                    title: "Categoría actualizada",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                });

            } else {

                const nuevaCategoria = await crearCategoriaAPI(datos);

                setCategorias(actuales => [
                    nuevaCategoria,
                    ...actuales
                ]);

                Swal.fire({
                    title: "Categoría registrada",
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

    // Desactivar categoría sin quitarla de la tabla
    const desactivarCategoria = (categoria) => {

        Swal.fire({
            title: "¿Desactivar categoría?",
            text: `Se desactivará «${categoria.nombre}»`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        }).then(async (resultado) => {

            if (resultado.isConfirmed) {
                try {
                    await desactivarCategoriaAPI(categoria.id_categoria);

                    setCategorias(actuales =>
                        actuales.map(item =>
                            item.id_categoria === categoria.id_categoria
                                ? { ...item, activo: 0 }
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Categoría desactivada",
                        icon: "success",
                        confirmButtonColor: COLOR
                    });

                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    // Reactivar categoría desde la tabla
    const reactivarCategoria = (categoria) => {

        Swal.fire({
            title: "¿Reactivar categoría?",
            text: `Se volverá a activar «${categoria.nombre}»`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, reactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: COLOR
        }).then(async (resultado) => {

            if (resultado.isConfirmed) {
                try {
                    await reactivarCategoriaAPI(categoria.id_categoria);

                    setCategorias(actuales =>
                        actuales.map(item =>
                            item.id_categoria === categoria.id_categoria
                                ? { ...item, activo: 1 }
                                : item
                        )
                    );

                    Swal.fire({
                        title: "Categoría reactivada",
                        icon: "success",
                        confirmButtonColor: COLOR
                    });

                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    // Columnas de la tabla
    const columnas = [
        {
            name: "ID",
            selector: fila => fila.id_categoria,
            sortable: true,
            width: "80px"
        },
        {
            name: "Nombre",
            selector: fila => fila.nombre,
            sortable: true,
            grow: 2
        },
        {
            name: "Descripción",
            selector: fila => fila.descripcion,
            sortable: true,
            grow: 3
        },
        {
            name: "Estado",
            selector: fila => Number(fila.activo) === 1
                ? "Activo"
                : "Inactivo",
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
                                    onClick={() => desactivarCategoria(fila)}
                                >
                                    <i className="bi bi-toggle-off"></i>
                                </button>
                            </>
                        )}

                        {!activo && (
                            <button
                                className="btn btn-sm btn-outline-success"
                                title="Reactivar"
                                onClick={() => reactivarCategoria(fila)}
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

    // Buscador por nombre, descripción y estado
    const texto = busqueda.toLowerCase();

    const categoriasFiltradas = categorias.filter(categoria => {
        const activo = Number(categoria.activo) === 1;

        return (
            String(categoria.nombre).toLowerCase().includes(texto) ||
            String(categoria.descripcion).toLowerCase().includes(texto) ||
            (activo ? "activo" : "inactivo").includes(texto)
        );
    });

    return (
        <section className="bk-panel">

            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">

                <div>
                    <h2 className="mb-1">Categorías</h2>

                    <p className="text-secondary mb-0">
                        Administra las categorías de tus productos
                    </p>
                </div>

                <button
                    className="btn-nuevo"
                    onClick={() => abrirFormulario()}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nueva categoría
                </button>

            </div>

            {mostrarFormulario && (
                <div className="card p-4 mb-4">

                    <h5 className="mb-3">
                        {categoriaEditando
                            ? "Editar categoría"
                            : "Registrar categoría"}
                    </h5>

                    <FormularioCategoria
                        key={categoriaEditando?.id_categoria ?? "nuevo"}
                        categoria={categoriaEditando}
                        guardar={guardarCategoria}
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
                data={categoriasFiltradas}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent="Cargando categorías..."
                noDataComponent="No hay categorías registradas"
            />

        </section>
    );
}

export default TablaCategorias;
