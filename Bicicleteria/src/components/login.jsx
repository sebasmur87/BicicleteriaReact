
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import { iniciarSesionAPI } from "../services/authService";
import { solicitarRecuperacionAPI } from "../services/recuperacionService";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const COLOR_BOTON = "#ff6a1a";
const COLOR_OSCURO = "#1b2430";

function Login({ onLogin, sesion, onLogout }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [procesando, setProcesando] = useState(false);
  const [mostrarRecuperacion, setMostrarRecuperacion] = useState(false);

  const iniciarSesion = async (e) => {
    e.preventDefault();

    if (procesando) return;

    setProcesando(true);

    try {
      const resultado = await iniciarSesionAPI(
        correo.trim().toLowerCase(),
        password
      );

      if (
        !resultado.token ||
        !resultado.usuario?.rol ||
        resultado.usuario?.id == null
      ) {
        throw new Error("La respuesta del servidor no contiene una sesión válida.");
      }

      await Swal.fire({
        icon: "success",
        title: `¡Bienvenido a Pedal Andino, ${resultado.usuario.nombre || "usuario"}!`,
        text: "Has iniciado sesión correctamente.",
        confirmButtonText: "Continuar",
        confirmButtonColor: COLOR_BOTON
      });

      const rol = resultado.usuario.rol === "administrador"
        ? "admin"
        : resultado.usuario.rol;

      onLogin(rol, resultado.usuario.id, resultado.token);

    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "No se pudo iniciar sesión",
        text: error.message,
        confirmButtonText: "Intentar nuevamente",
        confirmButtonColor: COLOR_BOTON
      });
    } finally {
      setProcesando(false);
    }
  };

  // Solicitar recuperación de contraseña
  const recuperar = async (e) => {
    e.preventDefault();

    if (procesando) return;

    setProcesando(true);

    try {
      const resultado = await solicitarRecuperacionAPI(
        correo.trim().toLowerCase()
      );

      await Swal.fire({
        icon: "success",
        title: "Solicitud procesada",
        text: resultado.mensaje,
        confirmButtonColor: COLOR_BOTON
      });

      setMostrarRecuperacion(false);

    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "No se pudo procesar la solicitud",
        text: error.message,
        confirmButtonColor: COLOR_BOTON
      });
    } finally {
      setProcesando(false);
    }
  };

  const estiloInput = {
    borderRadius: "10px",
    padding: "13px 15px",
    border: "1px solid #dce0e5",
    backgroundColor: "#fafafa"
  };

  const estiloBoton = {
    backgroundColor: COLOR_BOTON,
    color: "white",
    border: "none",
    borderRadius: "10px",
    transition: "0.2s"
  };

  return (
    <div
      className="d-flex flex-column"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f2ec"
      }}
    >

      {/* Navbar */}
      <Navbar
          sesion={sesion}
          onLogout={onLogout}
      />

      {/* Contenido principal */}
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-11 col-sm-9 col-md-6 col-lg-5 col-xl-4">

              <div
                className="card border-0 shadow-lg overflow-hidden"
                style={{
                  borderRadius: "20px",
                  backgroundColor: "white"
                }}
              >

                {/* Encabezado */}
                <div
                  className="text-center text-white py-4 px-3"
                  style={{
                    backgroundColor: COLOR_OSCURO,
                    borderBottom: `4px solid ${COLOR_BOTON}`
                  }}
                >
                  <div
                    className="mb-2"
                    style={{
                      color: COLOR_BOTON,
                      fontSize: "38px"
                    }}
                  >
                    <i className="bi bi-bicycle"></i>
                  </div>

                  <h4 className="fw-bold mb-1">
                    PEDAL ANDINO
                  </h4>

                  <p className="mb-0 small" style={{ color: "#c5cbd3" }}>
                    Tu pasión, nuestro camino
                  </p>
                </div>

                <div className="p-4 p-md-5">

                  {/* Título */}
                  <div className="text-center mb-4">
                    <h2
                      className="fw-bold mb-2"
                      style={{ color: COLOR_OSCURO }}
                    >
                      {mostrarRecuperacion
                        ? "Recuperar contraseña"
                        : "¡Bienvenido de nuevo!"}
                    </h2>

                    <p className="text-muted mb-0">
                      {mostrarRecuperacion
                        ? "Ingresa el correo asociado a tu cuenta."
                        : "Ingresa tus datos para continuar."}
                    </p>
                  </div>

                  {mostrarRecuperacion ? (

                    // Formulario de recuperación
                    <form onSubmit={recuperar}>

                      <div className="mb-4">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-envelope me-2" style={{ color: COLOR_BOTON }}></i>
                          Correo electrónico
                        </label>

                        <input
                          type="email"
                          className="form-control"
                          style={estiloInput}
                          placeholder="correo@ejemplo.com"
                          value={correo}
                          onChange={(e) => setCorreo(e.target.value)}
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={procesando}
                        className="btn w-100 py-3 fw-semibold"
                        style={estiloBoton}
                      >
                        <i className="bi bi-send me-2"></i>
                        {procesando ? "Enviando..." : "Enviar enlace"}
                      </button>

                      <button
                        type="button"
                        disabled={procesando}
                        className="btn btn-link w-100 mt-3 text-decoration-none fw-semibold"
                        style={{ color: COLOR_OSCURO }}
                        onClick={() => setMostrarRecuperacion(false)}
                      >
                        <i className="bi bi-arrow-left me-2"></i>
                        Volver a iniciar sesión
                      </button>

                    </form>

                  ) : (

                    // Formulario de inicio de sesión
                    <form onSubmit={iniciarSesion}>

                      <div className="mb-3">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-envelope me-2" style={{ color: COLOR_BOTON }}></i>
                          Correo electrónico
                        </label>

                        <input
                          type="email"
                          className="form-control"
                          style={estiloInput}
                          placeholder="correo@ejemplo.com"
                          value={correo}
                          onChange={(e) => setCorreo(e.target.value)}
                          required
                        />
                      </div>

                      <div className="mb-2">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-lock me-2" style={{ color: COLOR_BOTON }}></i>
                          Contraseña
                        </label>

                        <input
                          type="password"
                          className="form-control"
                          style={estiloInput}
                          placeholder="Ingresa tu contraseña"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>

                      <div className="text-end mb-4">
                        <button
                          type="button"
                          disabled={procesando}
                          className="btn btn-link p-0 text-decoration-none fw-semibold"
                          style={{ color: COLOR_BOTON }}
                          onClick={() => {
                            setPassword("");
                            setMostrarRecuperacion(true);
                          }}
                        >
                          ¿Olvidaste tu contraseña?
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={procesando}
                        className="btn w-100 py-3 fw-semibold"
                        style={estiloBoton}
                      >
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        {procesando ? "Ingresando..." : "Iniciar sesión"}
                      </button>

                    </form>
                  )}

                  {!mostrarRecuperacion && (
                    <div className="text-center mt-4 pt-3 border-top">
                      <span className="text-muted">
                        ¿Todavía no tienes cuenta?{" "}
                      </span>

                      <Link
                        to="/registro"
                        className="fw-bold text-decoration-none"
                        style={{ color: COLOR_BOTON }}
                      >
                        Regístrate
                      </Link>
                    </div>
                  )}

                </div>

                {/* Pie de tarjeta */}
                <div
                  className="text-center py-3"
                  style={{
                    backgroundColor: "#f8f9fa",
                    borderTop: "1px solid #edf0f2"
                  }}
                >
                  <small className="text-muted">
                    <i className="bi bi-bicycle me-1" style={{ color: COLOR_BOTON }}></i>
                    Pedal Andino · Siempre en movimiento
                  </small>
                </div>

              </div>

            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Login;
