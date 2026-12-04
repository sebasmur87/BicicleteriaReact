
import { useState, useEffect } from "react"
import Swal from "sweetalert2"
import DataTable from "react-data-table-component"
import FormularioProducto from "./FormularioProductos"
import {
    listarProductosAPI,
    crearProductoAPI,
    actualizarProductoAPI,
    desactivarProductoAPI
} from "../services/productos.Service"
import { formatearPrecio, STOCK_BAJO } from "../utils/productosStorage"
import { opcionesPaginacion } from "../utils/tablaConfig"

const COLOR = "#1b2430"

function TablaProductos({ esAdmin = false }) {
    const [productos, setProductos] = useState([])
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [productoEditando, setProductoEditando] = useState(null)
    const [busqueda, setBusqueda] = useState("")
    const [cargando, setCargando] = useState(true)

    // Cargar productos desde el backend
    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await listarProductosAPI()
                setProductos(datos)
            } catch (error) {
                Swal.fire("Error", error.message, "error")
            } finally {
                setCargando(false)
            }
        }

        cargarProductos()
    }, [])

    const abrirFormulario = (producto = null) => {
        setProductoEditando(producto)
        setMostrarFormulario(true)
    }

    const cerrarFormulario = () => {
        setMostrarFormulario(false)
        setProductoEditando(null)
    }

    // Registrar o actualizar producto
    const guardarProducto = async (datos) => {
        try {
            if (productoEditando) {
                const productoActualizado = await actualizarProductoAPI(
                    productoEditando.id_producto,
                    datos
                )

                setProductos(actuales =>
                    actuales.map(producto =>
                        producto.id_producto === productoEditando.id_producto
                            ? productoActualizado
                            : producto
                    )
                )

                Swal.fire({
                    title: "Producto actualizado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                })
            } else {
                const nuevoProducto = await crearProductoAPI(datos)

                setProductos(actuales => [nuevoProducto, ...actuales])

                Swal.fire({
                    title: "Producto registrado",
                    icon: "success",
                    timer: 1800,
                    showConfirmButton: false
                })
            }

            cerrarFormulario()
        } catch (error) {
            Swal.fire("Error", error.message, "error")
        }
    }

    // Desactivar producto
    const eliminarProducto = (producto) => {
        Swal.fire({
            title: "¿Desactivar producto?",
            text: `Se quitará «${producto.nombre}» del inventario`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#dc3545"
        }).then(async (resultado) => {
            if (resultado.isConfirmed) {
                try {
                    await desactivarProductoAPI(producto.id_producto)

                    setProductos(actuales =>
                        actuales.filter(item =>
                            item.id_producto !== producto.id_producto
                        )
                    )

                    Swal.fire({
                        title: "Producto desactivado",
                        icon: "success",
                        confirmButtonColor: COLOR
                    })
                } catch (error) {
                    Swal.fire("Error", error.message, "error")
                }
            }
        })
    }

    const columnas = [
        {
            name: "ID",
            selector: fila => fila.id_producto,
            sortable: true,
            width: "70px"
        },
        {
            name: "Producto",
            selector: fila => fila.nombre,
            sortable: true,
            grow: 2
        },
        {
            name: "Descripción",
            selector: fila => fila.descripcion,
            sortable: true,
            grow: 2
        },
        {
            name: "Precio",
            selector: fila => fila.precio,
            format: fila => formatearPrecio(fila.precio),
            sortable: true
        },
        {
            name: "Stock",
            selector: fila => fila.stock,
            sortable: true,
            cell: fila => (
                <span className={Number(fila.stock) <= STOCK_BAJO ? "text-danger fw-bold" : ""}>
                    {fila.stock}
                    {Number(fila.stock) > 0 && Number(fila.stock) <= STOCK_BAJO && (
                        <i className="bi bi-exclamation-triangle ms-1" title="Stock bajo"></i>
                    )}
                </span>
            )
        },
        {
            name: "Estado",
            selector: fila => fila.est_disponibilidad,
            sortable: true,
            cell: fila => {
                const clase = fila.est_disponibilidad === "Disponible"
                    ? "lista"
                    : "cancelada"

                return (
                    <span className={`bk-status ${clase}`}>
                        {fila.est_disponibilidad}
                    </span>
                )
            }
        },
        {
            name: "Acciones",
            cell: fila => (
                <div className="d-flex gap-2">
                    {esAdmin && (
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
                                onClick={() => eliminarProducto(fila)}
                            >
                                <i className="bi bi-trash"></i>
                            </button>
                        </>
                    )}
                </div>
            ),
            minWidth: "120px"
        }
    ]

    const texto = busqueda.toLowerCase()

    const productosFiltrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto) ||
        producto.est_disponibilidad.toLowerCase().includes(texto)
    )

    return (
        <section className="bk-panel">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">Productos</h2>
                    <p className="text-secondary mb-0">
                        Administra bicicletas, accesorios y repuestos
                    </p>
                </div>

                {esAdmin && (
                    <button className="btn-nuevo" onClick={() => abrirFormulario()}>
                        <i className="bi bi-plus-circle me-2"></i>
                        Nuevo producto
                    </button>
                )}
            </div>

            {esAdmin && mostrarFormulario && (
                <div className="card p-4 mb-4">
                    <h5 className="mb-3">
                        {productoEditando ? "Editar producto" : "Registrar producto"}
                    </h5>

                    <FormularioProducto
                        key={productoEditando?.id_producto ?? "nuevo"}
                        producto={productoEditando}
                        guardar={guardarProducto}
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
                        placeholder="Buscar por nombre, descripción o estado"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
            </div>

            <DataTable
                columns={columnas}
                data={productosFiltrados}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                progressPending={cargando}
                progressComponent="Cargando productos..."
                noDataComponent="No hay productos registrados"
            />
        </section>
    )
}

export default TablaProductos
