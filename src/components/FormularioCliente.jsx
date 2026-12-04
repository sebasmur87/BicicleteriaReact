import { useState } from 'react';

function FormularioCliente({ cliente, guardar, cancelar }) {
    const [formulario, setFormulario] = useState({
        nombre: cliente?.nombre ?? '',
        apellido: cliente?.apellido ?? '',
        telefono: cliente?.telefono ?? '',
        correo: cliente?.correo ?? '',
        direccion: cliente?.direccion ?? ''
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
                <label className="form-label">Nombre</label>
                <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    maxLength="100"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Apellido</label>
                <input
                    type="text"
                    name="apellido"
                    className="form-control"
                    value={formulario.apellido}
                    onChange={manejarCambio}
                    maxLength="100"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Teléfono</label>
                <input
                    type="tel"
                    name="telefono"
                    className="form-control"
                    value={formulario.telefono}
                    onChange={manejarCambio}
                    maxLength="20"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Correo</label>
                <input
                    type="email"
                    name="correo"
                    className="form-control"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    maxLength="150"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Dirección</label>
                <input
                    type="text"
                    name="direccion"
                    className="form-control"
                    value={formulario.direccion}
                    onChange={manejarCambio}
                    maxLength="200"
                    required
                />
            </div>

            <button type="submit" className="btn btn-primary me-2">
                Guardar cambios
            </button>

            <button
                type="button"
                className="btn btn-secondary"
                onClick={cancelar}
            >
                Cancelar
            </button>
        </form>
    );
}

export default FormularioCliente;