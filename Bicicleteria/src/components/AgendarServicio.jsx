
import { useEffect, useState } from "react"

import {
    listarServiciosClienteAPI,
    listarMisOrdenesAPI,
    agendarServicioAPI
} from "../services/ordenes.Service"

// Obtener la fecha local
function obtenerFechaActual() {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function AgendarServicio() {
    const [servicios, setServicios] = useState([])
    const [ordenes, setOrdenes] = useState([])

    const [formulario, setFormulario] = useState({
        id_servicio: "",
        fecha_solicitud: obtenerFechaActual(),
        descripcion: ""
    })

    const [cargando, setCargando] = useState(true)
    const [guardando, setGuardando] = useState(false)
    const [error, setError] = useState("")
    const [mensaje, setMensaje] = useState("")

    // Cargar servicios y órdenes del cliente
    async function cargarDatos() {
        try {
            setCargando(true)
            setError("")

            const [datosServicios, datosOrdenes] = await Promise.all([
                listarServiciosClienteAPI(),
                listarMisOrdenesAPI()
            ])

            setServicios(datosServicios)
            setOrdenes(datosOrdenes)

        } catch (error) {
            setError(error.message)
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarDatos()
    }, [])

    // Actualizar campos
    function manejarCambio(e) {
        const { name, value } = e.target

        setFormulario({
            ...formulario,
            [name]: value
        })
    }

    // Enviar solicitud
    async function manejarEnvio(e) {
        e.preventDefault()

        setError("")
        setMensaje("")

        if (!formulario.id_servicio) {
            setError("Selecciona un servicio")
            return
        }

        try {
            setGuardando(true)

            const respuesta = await agendarServicioAPI({
                id_servicio: Number(formulario.id_servicio),
                fecha_solicitud: formulario.fecha_solicitud,
                descripcion: formulario.descripcion.trim() || null
            })

            setMensaje(respuesta.mensaje)

            setFormulario({
                id_servicio: "",
                fecha_solicitud: obtenerFechaActual(),
                descripcion: ""
            })

            await cargarDatos()

        } catch (error) {
            setError(error.message)
        } finally {
            setGuardando(false)
        }
    }

    if (cargando) {
        return (
            <div className="text-center p-4">
                Cargando información...
            </div>
        )
    }

    return (
        <div className="container-fluid">

            <div className="mb-4">
                <h3>Agendar servicio</h3>

                <p className="text-muted">
                    Solicita un servicio para el mantenimiento
                    de tu bicicleta.
                </p>
            </div>

            {mensaje && (
                <div className="alert alert-success">
                    {mensaje}
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Formulario */}
            <div className="card shadow-sm mb-4">
                <div className="card-header">
                    <h5 className="mb-0">
                        Nueva solicitud
                    </h5>
                </div>

                <div className="card-body">

                    <form onSubmit={manejarEnvio}>

                        <div className="mb-3">
                            <label className="form-label">
                                Servicio
                            </label>

                            <select
                                className="form-select"
                                name="id_servicio"
                                value={formulario.id_servicio}
                                onChange={manejarCambio}
                                required
                            >
                                <option value="">
                                    Selecciona un servicio
                                </option>

                                {servicios.map(servicio => (
                                    <option
                                        key={servicio.id_servicio}
                                        value={servicio.id_servicio}
                                    >
                                        {servicio.nombre} - $
                                        {Number(servicio.precio).toLocaleString("es-CO")}
                                    </option>
                                ))}
                            </select>

                            {servicios.length === 0 && (
                                <small className="text-muted">
                                    No hay servicios disponibles actualmente.
                                </small>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Fecha del servicio
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                name="fecha_solicitud"
                                value={formulario.fecha_solicitud}
                                min={obtenerFechaActual()}
                                onChange={manejarCambio}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Descripción del problema
                            </label>

                            <textarea
                                className="form-control"
                                name="descripcion"
                                rows="4"
                                maxLength="1000"
                                placeholder="Describe qué necesita tu bicicleta..."
                                value={formulario.descripcion}
                                onChange={manejarCambio}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-success"
                            disabled={guardando || servicios.length === 0}
                        >
                            {guardando
                                ? "Agendando..."
                                : "Solicitar servicio"
                            }
                        </button>

                    </form>
                </div>
            </div>

            {/* Historial de solicitudes */}
            <div className="card shadow-sm">

                <div className="card-header">
                    <h5 className="mb-0">
                        Mis solicitudes
                    </h5>
                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-striped table-hover align-middle">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Servicio</th>
                                    <th>Fecha</th>
                                    <th>Empleado</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>

                            <tbody>
                                {ordenes.length > 0 ? (
                                    ordenes.map(orden => (
                                        <tr key={orden.id_orden}>
                                            <td>{orden.id_orden}</td>

                                            <td>
                                                {orden.servicio_nombre}
                                            </td>

                                            <td>
                                                {String(orden.fecha_solicitud).slice(0, 10)}
                                            </td>

                                            <td>
                                                {orden.empleado_nombre
                                                    ? `${orden.empleado_nombre} ${orden.empleado_apellido || ""}`
                                                    : "Pendiente de asignación"
                                                }
                                            </td>

                                            <td>
                                                <span className="badge bg-warning text-dark">
                                                    {orden.estado}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="text-center text-muted"
                                        >
                                            Todavía no tienes solicitudes.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default AgendarServicio
