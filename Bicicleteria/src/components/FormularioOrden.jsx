import { useEffect, useState } from 'react';

import {
    obtenerOpcionesOrdenAPI
} from '../services/ordenes.Service';

function FormularioOrden({ orden, onGuardar, onCancelar }) {

    const [opciones, setOpciones] = useState({
        clientes: [],
        empleados: [],
        servicios: []
    });

    const [formulario, setFormulario] = useState({
        id_cliente: '',
        id_servicio: '',
        id_empleado: '',
        descripcion: '',
        fecha_solicitud: new Date().toISOString().slice(0, 10),
        fecha_entrega: '',
        estado: 'Pendiente'
    });

    const [cargandoOpciones, setCargandoOpciones] = useState(true);

    useEffect(() => {
        cargarOpciones();
    }, []);

    useEffect(() => {
        if (orden) {
            setFormulario({
                id_cliente: orden.id_cliente,
                id_servicio: orden.id_servicio,
                id_empleado: orden.id_empleado,
                descripcion: orden.descripcion || '',
                fecha_solicitud: String(orden.fecha_solicitud).slice(0, 10),
                fecha_entrega: orden.fecha_entrega
                    ? String(orden.fecha_entrega).slice(0, 10)
                    : '',
                estado: orden.estado
            });
        }
    }, [orden]);

    async function cargarOpciones() {
        try {
            const datos = await obtenerOpcionesOrdenAPI();

            setOpciones(datos);
        } catch (error) {
            alert(error.message);
        } finally {
            setCargandoOpciones(false);
        }
    }

    function manejarCambio(e) {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    async function manejarEnvio(e) {
        e.preventDefault();

        await onGuardar({
            ...formulario,
            id_cliente: Number(formulario.id_cliente),
            id_servicio: Number(formulario.id_servicio),
            id_empleado: Number(formulario.id_empleado),
            fecha_entrega: formulario.fecha_entrega || null
        });
    }

    if (cargandoOpciones) {
        return <p>Cargando información del formulario...</p>;
    }

    return (
        <form onSubmit={manejarEnvio}>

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

                        {opciones.clientes.map(cliente => (
                            <option
                                key={cliente.id}
                                value={cliente.id}
                            >
                                {cliente.nombre} {cliente.apellido}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6 mb-3">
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
                            Seleccionar servicio
                        </option>

                        {opciones.servicios.map(servicio => (
                            <option
                                key={servicio.id_servicio}
                                value={servicio.id_servicio}
                            >
                                {servicio.nombre} - ${servicio.precio}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Empleado encargado
                    </label>

                    <select
                        className="form-select"
                        name="id_empleado"
                        value={formulario.id_empleado}
                        onChange={manejarCambio}
                        required
                    >
                        <option value="">
                            Seleccionar empleado
                        </option>

                        {opciones.empleados.map(empleado => (
                            <option
                                key={empleado.id}
                                value={empleado.id}
                            >
                                {empleado.nombre} {empleado.apellido}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Estado del trabajo
                    </label>

                    <select
                        className="form-select"
                        name="estado"
                        value={formulario.estado}
                        onChange={manejarCambio}
                        required
                    >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En proceso">En proceso</option>
                        <option value="Finalizado">Finalizado</option>
                        <option value="Cancelado">Cancelado</option>
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Fecha de solicitud
                    </label>

                    <input
                        type="date"
                        className="form-control"
                        name="fecha_solicitud"
                        value={formulario.fecha_solicitud}
                        onChange={manejarCambio}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Fecha de entrega
                    </label>

                    <input
                        type="date"
                        className="form-control"
                        name="fecha_entrega"
                        value={formulario.fecha_entrega}
                        onChange={manejarCambio}
                    />
                </div>

                <div className="col-12 mb-3">
                    <label className="form-label">
                        Descripción del trabajo
                    </label>

                    <textarea
                        className="form-control"
                        name="descripcion"
                        rows="3"
                        value={formulario.descripcion}
                        onChange={manejarCambio}
                        placeholder="Describe el mantenimiento o reparación..."
                    />
                </div>

            </div>

            <div className="d-flex gap-2 justify-content-end">

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancelar}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    {orden ? 'Actualizar orden' : 'Registrar orden'}
                </button>

            </div>

        </form>
    );
}

export default FormularioOrden;