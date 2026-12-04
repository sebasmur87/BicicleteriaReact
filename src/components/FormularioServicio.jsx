import { useState } from 'react';

function FormularioServicio({ servicio, guardar, cancelar }) {
    const [formulario, setFormulario] = useState({
        nombre: servicio?.nombre ?? '',
        descripcion: servicio?.descripcion ?? '',
        precio: servicio?.precio ?? '',
        tiempo_estimado: servicio?.tiempo_estimado ?? '',
        estado: servicio?.estado ?? 'Disponible'
    });

    const manejarCambio = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    const manejarEnvio = (e) => {
        e.preventDefault();

        guardar({
            ...formulario,
            precio: Number(formulario.precio)
        });
    };

    return (
        <form onSubmit={manejarEnvio}>
            <div className="mb-3">
                <label className="form-label">Nombre del servicio</label>
                <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    maxLength="50"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea
                    name="descripcion"
                    className="form-control"
                    value={formulario.descripcion}
                    onChange={manejarCambio}
                    maxLength="255"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                    type="number"
                    name="precio"
                    className="form-control"
                    value={formulario.precio}
                    onChange={manejarCambio}
                    min="0.01"
                    step="0.01"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Tiempo estimado</label>
                <input
                    type="text"
                    name="tiempo_estimado"
                    className="form-control"
                    placeholder="Ej: 1 hora y 30 minutos"
                    value={formulario.tiempo_estimado}
                    onChange={manejarCambio}
                    maxLength="50"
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

            <button type="submit" className="btn btn-primary me-2">
                Guardar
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

export default FormularioServicio;