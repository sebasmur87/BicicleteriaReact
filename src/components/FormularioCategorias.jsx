
import { useState } from "react";

function FormularioCategoria({ categoria, guardar, cancelar }) {
    const [formulario, setFormulario] = useState({
        nombre: categoria?.nombre ?? "",
        descripcion: categoria?.descripcion ?? ""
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
                <label className="form-label">Nombre de la categoría</label>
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
                <label className="form-label">Descripción</label>
                <textarea
                    name="descripcion"
                    className="form-control"
                    maxLength="100"
                    value={formulario.descripcion}
                    onChange={manejarCambio}
                    required
                />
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
                    {categoria ? "Actualizar categoría" : "Guardar categoría"}
                </button>
            </div>

        </form>
    );
}

export default FormularioCategoria;
