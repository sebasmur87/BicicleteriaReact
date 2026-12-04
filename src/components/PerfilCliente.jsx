import { useEffect, useState } from "react";
import "./PerfilCliente.css";
import { obtenerPerfilAPI, actualizarPerfilAPI } from "../services/authService";

const perfilVacio = { nombre: "", apellido: "", telefono: "", direccion: "" };
const camposPerfil = Object.keys(perfilVacio);

function PerfilCliente({ token, onActualizado }) {
    const [perfil, setPerfil] = useState(perfilVacio);
    const [correo, setCorreo] = useState("");
    const [borrador, setBorrador] = useState(perfilVacio);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let activo = true;

        obtenerPerfilAPI(token)
            .then(usuario => {
                if (!activo) return;
                setPerfil(Object.fromEntries(camposPerfil.map(campo => [campo, usuario[campo] ?? ""])));
                setCorreo(usuario.correo);
            })
            .catch(errorCarga => activo && setError(errorCarga.message))
            .finally(() => activo && setCargando(false));

        return () => { activo = false; };
    }, [token]);

    const iniciarEdicion = () => {
        setBorrador(perfil);
        setError("");
        setModoEdicion(true);
    };

    const cancelarEdicion = () => {
        setError("");
        setModoEdicion(false);
    };

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setBorrador(actual => ({ ...actual, [name]: value }));
    };

    const guardarPerfil = async (evento) => {
        evento.preventDefault();
        if (guardando) return;

        const perfilLimpio = Object.fromEntries(
            camposPerfil.map(campo => [campo, borrador[campo].trim()])
        );

        if (camposPerfil.some(campo => !perfilLimpio[campo])) {
            setError("Completa nombre, apellido, teléfono y dirección para guardar.");
            return;
        }

        setGuardando(true);
        try {
            const usuario = await actualizarPerfilAPI(token, perfilLimpio);
            setPerfil(Object.fromEntries(camposPerfil.map(campo => [campo, usuario[campo] ?? ""])));
            onActualizado?.(usuario);
            setError("");
            setModoEdicion(false);
        } catch (errorGuardado) {
            setError(errorGuardado.message || "No se pudieron guardar los cambios.");
        } finally {
            setGuardando(false);
        }
    };

    const nombreCompleto = `${perfil.nombre} ${perfil.apellido}`.trim();
    const iniciales = nombreCompleto
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(parte => parte[0].toUpperCase())
        .join("") || "CP";

    if (cargando) {
        return <p className="text-muted">Cargando tu perfil...</p>;
    }

    return (
        <div className="perfil-cliente">
            {error && (
                <div className="perfil-cliente-alert" role="alert">
                    <i className="bi bi-exclamation-circle" aria-hidden="true"></i>
                    <span>{error}</span>
                </div>
            )}

            <section className="perfil-cliente-card" aria-label="Perfil personal">
                <div className="perfil-cliente-banner">
                    <div className="perfil-cliente-identidad">
                        <div className="perfil-cliente-avatar" aria-hidden="true">{iniciales}</div>
                        <div>
                            <span className="perfil-cliente-etiqueta">PERFIL PERSONAL</span>
                            <h3>{nombreCompleto || "Tu perfil de cliente"}</h3>
                            <p>Administra la información asociada a tu cuenta</p>
                        </div>
                    </div>
                    {!modoEdicion && correo && (
                        <button
                            type="button"
                            className="perfil-cliente-boton perfil-cliente-boton-editar"
                            onClick={iniciarEdicion}
                        >
                            <i className="bi bi-pencil" aria-hidden="true"></i>
                            Editar perfil
                        </button>
                    )}
                </div>

                {modoEdicion ? (
                    <form className="perfil-cliente-formulario" onSubmit={guardarPerfil}>
                        <div className="perfil-cliente-grid">
                            <label className="perfil-cliente-campo">
                                <span>Nombre <b aria-hidden="true">*</b></span>
                                <input autoComplete="given-name" className="form-control" name="nombre"
                                    onChange={manejarCambio} required value={borrador.nombre} />
                            </label>

                            <label className="perfil-cliente-campo">
                                <span>Apellido <b aria-hidden="true">*</b></span>
                                <input autoComplete="family-name" className="form-control" name="apellido"
                                    onChange={manejarCambio} required value={borrador.apellido} />
                            </label>

                            <label className="perfil-cliente-campo">
                                <span>Teléfono <b aria-hidden="true">*</b></span>
                                <input autoComplete="tel" className="form-control" name="telefono" type="tel"
                                    onChange={manejarCambio} required value={borrador.telefono} />
                            </label>

                            <label className="perfil-cliente-campo">
                                <span>Dirección <b aria-hidden="true">*</b></span>
                                <input autoComplete="street-address" className="form-control" name="direccion"
                                    onChange={manejarCambio} required value={borrador.direccion} />
                            </label>

                            <label className="perfil-cliente-campo">
                                <span>Correo de acceso</span>
                                <input className="form-control perfil-cliente-correo" readOnly type="email" value={correo} />
                                <small>Este correo identifica tu cuenta y no se puede editar aquí.</small>
                            </label>
                        </div>

                        <div className="perfil-cliente-acciones">
                            <button type="button" className="perfil-cliente-boton perfil-cliente-boton-cancelar"
                                onClick={cancelarEdicion} disabled={guardando}>
                                Cancelar
                            </button>
                            <button type="submit" className="perfil-cliente-boton perfil-cliente-boton-guardar"
                                disabled={guardando}>
                                <i className="bi bi-check2" aria-hidden="true"></i>
                                {guardando ? "Guardando..." : "Guardar cambios"}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="perfil-cliente-detalles">
                        <div className="perfil-cliente-dato">
                            <span><i className="bi bi-envelope" aria-hidden="true"></i> Correo de acceso</span>
                            <strong>{correo}</strong>
                        </div>
                        <div className="perfil-cliente-dato">
                            <span><i className="bi bi-telephone" aria-hidden="true"></i> Teléfono</span>
                            <strong>{perfil.telefono || "Aún no agregado"}</strong>
                        </div>
                        <div className="perfil-cliente-dato">
                            <span><i className="bi bi-geo-alt" aria-hidden="true"></i> Dirección</span>
                            <strong>{perfil.direccion || "Aún no agregada"}</strong>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}

export default PerfilCliente;
