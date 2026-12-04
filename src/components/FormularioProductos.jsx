
import { useState } from "react";

function FormularioProducto({ producto, guardar, cancelar }) {
    const [formulario, setFormulario] = useState({
        nombre: producto?.nombre ?? "",
        descripcion: producto?.descripcion ?? "",
        precio: producto?.precio ?? "",
        imagen: producto?.imagen ?? "",
        stock: producto?.stock ?? "",
        est_disponibilidad: producto?.est_disponibilidad ?? "Disponible",
        id_categoria: producto?.id_categoria ?? "",
        id_proveedor: producto?.id_proveedor ?? ""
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
            precio: Number(formulario.precio),
            stock: Number(formulario.stock),
            id_categoria: Number(formulario.id_categoria),
            id_proveedor: Number(formulario.id_proveedor)
        });
    };

    return (
        <form onSubmit={manejarEnvio}>

            <div className="mb-3">
                <label className="form-label">Nombre del producto</label>
                <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    maxLength="30"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Descripción</label>
                <input
                    type="text"
                    name="descripcion"
                    className="form-control"
                    maxLength="50"
                    value={formulario.descripcion}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                    type="number"
                    name="precio"
                    className="form-control"
                    min="0.01"
                    step="0.01"
                    value={formulario.precio}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Imagen (ruta)</label>
                <input
                    type="text"
                    name="imagen"
                    className="form-control"
                    maxLength="255"
                    placeholder="/productos/bicicleta.jpg"
                    value={formulario.imagen}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Stock</label>
                <input
                    type="number"
                    name="stock"
                    className="form-control"
                    min="0"
                    step="1"
                    value={formulario.stock}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Disponibilidad</label>
                <select
                    name="est_disponibilidad"
                    className="form-select"
                    value={formulario.est_disponibilidad}
                    onChange={manejarCambio}
                    required
                >
                    <option value="Disponible">Disponible</option>
                    <option value="No Disponible">No Disponible</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label">ID de categoría</label>
                <input
                    type="number"
                    name="id_categoria"
                    className="form-control"
                    min="1"
                    step="1"
                    value={formulario.id_categoria}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">ID de proveedor</label>
                <input
                    type="number"
                    name="id_proveedor"
                    className="form-control"
                    min="1"
                    step="1"
                    value={formulario.id_proveedor}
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

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    <i className="bi bi-check-circle me-2"></i>
                    {producto ? "Actualizar producto" : "Guardar producto"}
                </button>
            </div>

        </form>
    );
}

export default FormularioProducto;
