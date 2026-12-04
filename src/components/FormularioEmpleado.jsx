import { useState } from "react"
import { cargosEmpleado } from "../utils/empleadosStorage"

// `guardar` es asíncrona y devuelve un mensaje de error (texto) si no pudo guardar.
function FormularioEmpleado({ empleado, guardar, cancelar }) {
    const [error, setError] = useState("")
    const [enviando, setEnviando] = useState(false)
    const [formulario, setFormulario] = useState({
        nombre: empleado?.nombre ?? "",
        apellido: empleado?.apellido ?? "",
        correo: empleado?.correo ?? "",
        telefono: empleado?.telefono ?? "",
        direccion: empleado?.direccion ?? "",
        password: "",
        cargo: empleado?.cargo || cargosEmpleado[0],
        activo: empleado ? String(empleado.activo) : "true"
    })

    const manejarCambio = (e) => {
        setError("")
        setFormulario({ ...formulario, [e.target.name]: e.target.value })
    }

    const manejarEnvio = async (e) => {
        e.preventDefault()
        if (enviando) return

        setEnviando(true)
        const datos = {
            nombre: formulario.nombre.trim(),
            apellido: formulario.apellido.trim(),
            correo: formulario.correo.trim().toLowerCase(),
            telefono: formulario.telefono.trim(),
            direccion: formulario.direccion.trim(),
            cargo: formulario.cargo,
            activo: formulario.activo === "true"
        }
        if (formulario.password) datos.password = formulario.password

        const mensaje = await guardar(datos)
        setEnviando(false)

        if (mensaje) {
            setError(mensaje)
        }
    }

    return (
        <form onSubmit={manejarEnvio}>
            {error && (
                <div className="alert alert-warning py-2" role="alert">
                    <i className="bi bi-exclamation-triangle me-2"></i>{error}
                </div>
            )}

            <div className="row g-3">
                <div className="col-md-6">
                    <label className="form-label">Nombre</label>
                    <input type="text" name="nombre" className="form-control"
                        value={formulario.nombre} onChange={manejarCambio} required />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Apellido</label>
                    <input type="text" name="apellido" className="form-control"
                        value={formulario.apellido} onChange={manejarCambio} required />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Correo de acceso</label>
                    <input type="email" name="correo" className="form-control"
                        value={formulario.correo} onChange={manejarCambio} required />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Teléfono</label>
                    <input type="tel" name="telefono" className="form-control" minLength={7}
                        value={formulario.telefono} onChange={manejarCambio} required />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Dirección</label>
                    <input type="text" name="direccion" className="form-control"
                        value={formulario.direccion} onChange={manejarCambio} required />
                </div>

                <div className="col-md-6">
                    <label className="form-label">
                        {empleado ? "Nueva contraseña" : "Contraseña (mínimo 8)"}
                    </label>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        autoComplete="new-password"
                        placeholder={empleado ? "Vacío = no cambiar" : ""}
                        minLength={empleado && !formulario.password ? undefined : 8}
                        value={formulario.password}
                        onChange={manejarCambio}
                        required={!empleado}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Cargo</label>
                    <select className="form-select" name="cargo" value={formulario.cargo} onChange={manejarCambio}>
                        {[...new Set([formulario.cargo, ...cargosEmpleado])].map(cargo => (
                            <option key={cargo} value={cargo}>{cargo}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Estado de la cuenta</label>
                    <select className="form-select" name="activo" value={formulario.activo} onChange={manejarCambio}>
                        <option value="true">Activo</option>
                        <option value="false">Inactivo (no puede ingresar)</option>
                    </select>
                </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
                <button type="button" className="btn btn-outline-secondary" onClick={cancelar} disabled={enviando}>
                    Cancelar
                </button>
                <button type="submit" className="btn btn-success" disabled={enviando}>
                    <i className="bi bi-check-circle me-2"></i>
                    {enviando ? "Guardando..." : empleado ? "Actualizar empleado" : "Guardar empleado"}
                </button>
            </div>
        </form>
    )
}

export default FormularioEmpleado
