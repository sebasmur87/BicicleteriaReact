import { useState, useEffect } from "react"
import Swal from "sweetalert2"
import DataTable from "react-data-table-component"
import FormularioEmpleado from "./FormularioEmpleado"
import {
    listarEmpleadosAPI,
    crearEmpleadoAPI,
    actualizarEmpleadoAPI,
    cambiarEstadoEmpleadoAPI
} from "../services/empleados.Service"
import { opcionesPaginacion } from "../utils/tablaConfig"

function TablaEmpleados() {
    const [empleados, setEmpleados] = useState([])
    const [cargando, setCargando] = useState(true)
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [empleadoEditando, setEmpleadoEditando] = useState(null)
    const [busqueda, setBusqueda] = useState("")

    async function cargarEmpleados() {
        try {
            setCargando(true)
            setEmpleados(await listarEmpleadosAPI())
        } catch (error) {
            Swal.fire("Error", error.message, "error")
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarEmpleados()
    }, [])

    const abrirFormulario = (empleado = null) => {
        setEmpleadoEditando(empleado)
        setMostrarFormulario(true)
    }

    const cerrarFormulario = () => {
        setMostrarFormulario(false)
        setEmpleadoEditando(null)
    }

    // Devuelve un texto de error para mostrarlo en el formulario, o undefined si todo salió bien.
    const guardarEmpleado = async (datos) => {
        try {
            if (empleadoEditando) {
                await actualizarEmpleadoAPI(empleadoEditando.id, datos)
            } else {
                await crearEmpleadoAPI(datos)
            }
        } catch (error) {
            return error.message
        }

        Swal.fire({
            title: empleadoEditando ? "Empleado actualizado" : "Empleado registrado",
            icon: "success",
            timer: 1800,
            showConfirmButton: false
        })
        cerrarFormulario()
        cargarEmpleados()
    }

    const alternarActivo = async (empleado) => {
        try {
            await cambiarEstadoEmpleadoAPI(empleado.id, !empleado.activo)
            cargarEmpleados()
        } catch (error) {
            Swal.fire("Error", error.message, "error")
        }
    }

    const columnas = [
        { name: "Nombre", selector: fila => `${fila.nombre} ${fila.apellido}`, sortable: true, grow: 1.3 },
        { name: "Correo", selector: fila => fila.correo, sortable: true, grow: 1.5 },
        { name: "Teléfono", selector: fila => fila.telefono, sortable: true },
        { name: "Cargo", selector: fila => fila.cargo || "—", sortable: true },
        {
            name: "Estado",
            selector: fila => fila.activo,
            sortable: true,
            cell: fila => (
                <span className={`bk-status ${fila.activo ? "lista" : "cancelada"}`}>
                    {fila.activo ? "Activo" : "Inactivo"}
                </span>
            )
        },
        {
            name: "Acciones",
            minWidth: "120px",
            cell: fila => (
                <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" title="Editar" onClick={() => abrirFormulario(fila)}>
                        <i className="bi bi-pencil-square"></i>
                    </button>
                    <button
                        className="btn btn-sm btn-outline-secondary"
                        title={fila.activo ? "Desactivar cuenta" : "Activar cuenta"}
                        onClick={() => alternarActivo(fila)}
                    >
                        <i className={`bi ${fila.activo ? "bi-toggle-on" : "bi-toggle-off"}`}></i>
                    </button>
                </div>
            )
        }
    ]

    const texto = busqueda.toLowerCase()
    const empleadosFiltrados = empleados.filter(empleado =>
        `${empleado.nombre} ${empleado.apellido}`.toLowerCase().includes(texto) ||
        empleado.correo.toLowerCase().includes(texto) ||
        (empleado.cargo || "").toLowerCase().includes(texto)
    )

    return (
        <section className="bk-panel">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">Empleados</h2>
                    <p className="text-secondary mb-0">Crea cuentas para el equipo del taller y la tienda</p>
                </div>
                <button className="btn-nuevo" onClick={() => abrirFormulario()}>
                    <i className="bi bi-plus-circle me-2"></i>Nuevo empleado
                </button>
            </div>

            {mostrarFormulario && (
                <div className="card p-4 mb-4">
                    <h5 className="mb-3">{empleadoEditando ? "Editar empleado" : "Registrar empleado"}</h5>
                    <FormularioEmpleado
                        key={empleadoEditando?.id ?? "nuevo"}
                        empleado={empleadoEditando}
                        guardar={guardarEmpleado}
                        cancelar={cerrarFormulario}
                    />
                </div>
            )}

            <div className="d-flex justify-content-end mb-3">
                <div className="input-group w-100" style={{ maxWidth: "400px" }}>
                    <span className="input-group-text"><i className="bi bi-search" aria-hidden="true"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Buscar por nombre, correo o cargo"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
            </div>

            <DataTable
                columns={columnas}
                data={empleadosFiltrados}
                progressPending={cargando}
                pagination
                paginationComponentOptions={opcionesPaginacion}
                highlightOnHover
                striped
                responsive
                noDataComponent="No hay empleados registrados"
            />
        </section>
    )
}

export default TablaEmpleados
