
import { useState } from "react";

const cargosEmpleado = [
    "Mecánico",
    "Vendedor",
    "Cajero",
    "Jefe de taller"
];

function FormularioEmpleado({ empleado, guardar, cancelar }) {
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    const [formulario, setFormulario] = useState({
        nombre: empleado?.nombre ?? "",
        apellido: empleado?.apellido ?? "",
        telefono: empleado?.telefono ?? "",
        correo: empleado?.correo ?? "",
        direccion: empleado?.direccion ?? "",
        cargo: empleado?.cargo ?? cargosEmpleado[0],
        password: ""
    });

    const manejarCambio = (e) => {
        setError("");

        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError("");
        setGuardando(true);

        try {
            await guardar({
                nombre: formulario.nombre.trim(),
                apellido: formulario.apellido.trim(),
                telefono: formulario.telefono.trim(),
                correo: formulario.correo.trim().toLowerCase(),
                direccion: formulario.direccion.trim(),
                cargo: formulario.cargo,
                password: formulario.password
            });
        } catch (error) {
            setError(error.message || "No se pudo guardar el empleado");
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={manejarEnvio}>
            {error && (
                <div className="alert alert-warning py-2" role="alert">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                </div>
            )}

            <div className="row g-3">
                <div className="col-md-6">
                    <label className="form-label">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        className="form-control"
                        value={formulario.nombre}
                        onChange={manejarCambio}
                        required
                        minLength={2}
                        maxLength={100}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Apellido</label>
                    <input
                        type="text"
                        name="apellido"
                        className="form-control"
                        value={formulario.apellido}
                        onChange={manejarCambio}
                        required
                        minLength={2}
                        maxLength={100}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Correo electrónico</label>
                    <input
                        type="email"
                        name="correo"
                        className="form-control"
                        value={formulario.correo}
                        onChange={manejarCambio}
                        required
                        maxLength={150}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Teléfono</label>
                    <input
                        type="text"
                        name="telefono"
                        className="form-control"
                        value={formulario.telefono}
                        onChange={manejarCambio}
                        required
                        minLength={7}
                        maxLength={20}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Dirección</label>
                    <input
                        type="text"
                        name="direccion"
                        className="form-control"
                        value={formulario.direccion}
                        onChange={manejarCambio}
                        required
                        minLength={3}
                        maxLength={200}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Cargo</label>
                    <select
                        name="cargo"
                        className="form-select"
                        value={formulario.cargo}
                        onChange={manejarCambio}
                        required
                    >
                        {cargosEmpleado.map(cargo => (
                            <option key={cargo} value={cargo}>
                                {cargo}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-12">
                    <label className="form-label">
                        {empleado
                            ? "Nueva contraseña (opcional)"
                            : "Contraseña"}
                    </label>

                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={formulario.password}
                        onChange={manejarCambio}
                        placeholder={
                            empleado
                                ? "Déjala vacía para conservar la actual"
                                : "Mínimo 8 caracteres"
                        }
                        minLength={formulario.password ? 8 : undefined}
                        required={!empleado}
                        autoComplete="new-password"
                    />
                </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={cancelar}
                    disabled={guardando}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="btn btn-success"
                    disabled={guardando}
                >
                    <i className="bi bi-check-circle me-2"></i>
                    {guardando
                        ? "Guardando..."
                        : empleado
                            ? "Actualizar empleado"
                            : "Guardar empleado"}
                </button>
            </div>
        </form>
    );
}

export default FormularioEmpleado;
