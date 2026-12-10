import { useEffect, useState } from 'react';

import {
    listarClientesVentaAPI
} from '../services/ventas.Service';

function FormularioVenta({ onCancelar }) {

    const [clientes, setClientes] = useState([]);
    const [cargando, setCargando] = useState(true);

    const [formulario, setFormulario] = useState({
        id_cliente: '',
        estado: 'Pendiente'
    });

    useEffect(() => {
        cargarClientes();
    }, []);

    async function cargarClientes() {
        try {
            const datos = await listarClientesVentaAPI();

            setClientes(datos);

        } catch (error) {
            alert(error.message);

        } finally {
            setCargando(false);
        }
    }

    function manejarCambio(e) {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    return (
        <form>

            <div className="row">

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Cliente
                    </label>

                    <select
                        className="form-select"
                        name="id_cliente"
                        value={formulario.id_cliente}
                        onChange={manejarCambio}
                        required
                    >
                        <option value="">
                            Seleccionar cliente
                        </option>

                        {clientes.map(cliente => (
                            <option
                                key={cliente.id}
                                value={cliente.id}
                            >
                                {cliente.nombre} {cliente.apellido}
                            </option>
                        ))}

                    </select>

                    {cargando && (
                        <small className="text-muted">
                            Cargando clientes...
                        </small>
                    )}

                </div>

                <div className="col-md-6 mb-3">

                    <label className="form-label">
                        Estado de venta
                    </label>

                    <select
                        className="form-select"
                        name="estado"
                        value={formulario.estado}
                        onChange={manejarCambio}
                    >
                        <option value="Pendiente">
                            Pendiente
                        </option>

                        <option value="Pagada">
                            Pagada
                        </option>

                        <option value="Cancelada">
                            Cancelada
                        </option>

                    </select>

                </div>

            </div>

            <div className="alert alert-info">
                El registro completo de la venta estará disponible
                cuando conectemos los productos y sus cantidades.
            </div>

            <div className="d-flex justify-content-end gap-2">

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancelar}
                >
                    Cancelar
                </button>

            </div>

        </form>
    );
}

export default FormularioVenta;