
import { useState } from "react";

function FormularioProveedor({ proveedor, guardar, cancelar }) {
    const [formulario, setFormulario] = useState({
        nombre: proveedor?.nombre ?? "",
        telefono: proveedor?.telefono ?? "",
        correo: proveedor?.correo ?? "",
        direccion: proveedor?.direccion ?? "",
        estado: proveedor?.estado ?? "Disponible"
    });

    const manejarCambio = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    const manejarEnvio = (e) => {
        e.preventDefault();
        guardar(formulario);
    };

    return (
        <form onSubmit={manejarEnvio}>

            <div className="mb-3">
                <label className="form-label">Nombre del proveedor</label>
                <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    maxLength="50"
                    minLength="2"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Teléfono</label>
                <input
                    type="tel"
                    name="telefono"
                    className="form-control"
                    maxLength="20"
                    minLength="7"
                    value={formulario.telefono}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
                <input
                    type="email"
                    name="correo"
                    className="form-control"
                    maxLength="100"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Dirección</label>
                <input
                    type="text"
                    name="direccion"
                    className="form-control"
                    maxLength="100"
                    minLength="3"
                    value={formulario.direccion}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Estado</label>
                <select
                    name="estado"
                    className="form-select"
                    value={formulario.estado}
                    onChange={manejarCambio}
                    required
                >
                    <option value="Disponible">Disponible</option>
                    <option value="No Disponible">No Disponible</option>
                </select>
            </div>

            <div className="d-flex justify-content-end gap-2">
                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={cancelar}
                >
                    Cancelar
                </button>

                <button type="submit" className="btn btn-success">
                    <i className="bi bi-check-circle me-2"></i>
                    {proveedor ? "Actualizar proveedor" : "Guardar proveedor"}
                </button>
            </div>

        </form>
    );
}

export default FormularioProveedor;
