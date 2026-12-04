
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { registrarClienteAPI } from "../services/authService";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const COLOR_BOTON = "#ff6a1a";
const COLOR_OSCURO = "#1b2430";

function Registro() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [procesando, setProcesando] = useState(false);

  const crearCuenta = async (e) => {
    e.preventDefault();

    if (procesando) return;

    if (password.length < 8) {
      await Swal.fire({
        icon: "warning",
        title: "Contraseña demasiado corta",
        text: "Tu contraseña debe tener al menos 8 caracteres.",
        confirmButtonColor: COLOR_BOTON
      });
      return;
    }

    if (password !== confirmarPassword) {
      await Swal.fire({
        icon: "warning",
        title: "Las contraseñas no coinciden",
        text: "Verifica que ambas contraseñas sean iguales.",
        confirmButtonColor: COLOR_BOTON
      });
      return;
    }

    setProcesando(true);

    try {
      await registrarClienteAPI({
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        telefono: telefono.trim(),
        correo: correo.trim().toLowerCase(),
        direccion: direccion.trim(),
        password
      });

      await Swal.fire({
        icon: "success",
        title: "¡Cuenta creada!",
        text: "Ya puedes iniciar sesión en Bicicletería SA.",
        confirmButtonText: "Continuar",
        confirmButtonColor: COLOR_BOTON
      });

      navigate("/login");

    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "No se pudo crear la cuenta",
        text: error.message,
        confirmButtonText: "Entendido",
        confirmButtonColor: COLOR_BOTON
      });
    } finally {
      setProcesando(false);
    }
  };

  const estiloInput = {
    borderRadius: "10px",
    padding: "12px 15px",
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
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-11 col-sm-10 col-md-9 col-lg-8 col-xl-7">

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
                    Bicicletería S.A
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
                      Crea tu cuenta
                    </h2>

                    <p className="text-muted mb-0">
                      Completa tus datos y empieza a disfrutar de nuestros productos.
                    </p>
                  </div>

                  <form onSubmit={crearCuenta}>

                    <div className="row g-3">

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-person me-2" style={{ color: COLOR_BOTON }}></i>
                          Nombre
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="given-name"
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-person me-2" style={{ color: COLOR_BOTON }}></i>
                          Apellido
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="family-name"
                          value={apellido}
                          onChange={(e) => setApellido(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-envelope me-2" style={{ color: COLOR_BOTON }}></i>
                          Correo electrónico
                        </label>

                        <input
                          type="email"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="email"
                          placeholder="correo@ejemplo.com"
                          value={correo}
                          onChange={(e) => setCorreo(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-telephone me-2" style={{ color: COLOR_BOTON }}></i>
                          Teléfono
                        </label>

                        <input
                          type="tel"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="tel"
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-geo-alt me-2" style={{ color: COLOR_BOTON }}></i>
                          Dirección
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="street-address"
                          value={direccion}
                          onChange={(e) => setDireccion(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-lock me-2" style={{ color: COLOR_BOTON }}></i>
                          Contraseña
                        </label>

                        <input
                          type="password"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="new-password"
                          minLength={8}
                          placeholder="Mínimo 8 caracteres"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold" style={{ color: COLOR_OSCURO }}>
                          <i className="bi bi-shield-lock me-2" style={{ color: COLOR_BOTON }}></i>
                          Confirmar contraseña
                        </label>

                        <input
                          type="password"
                          className="form-control"
                          style={estiloInput}
                          autoComplete="new-password"
                          value={confirmarPassword}
                          onChange={(e) => setConfirmarPassword(e.target.value)}
                          required
                        />
                      </div>

                    </div>

                    <button
                      type="submit"
                      disabled={procesando}
                      className="btn w-100 py-3 fw-semibold mt-4"
                      style={estiloBoton}
                    >
                      <i className="bi bi-person-plus me-2"></i>
                      {procesando ? "Creando cuenta..." : "Crear cuenta"}
                    </button>

                  </form>

                  {/* Enlace al Login */}
                  <div className="text-center mt-4 pt-3 border-top">
                    <span className="text-muted">
                      ¿Ya tienes una cuenta?{" "}
                    </span>

                    <Link
                      to="/login"
                      className="fw-bold text-decoration-none"
                      style={{ color: COLOR_BOTON }}
                    >
                      Inicia sesión
                    </Link>
                  </div>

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
                    Bicicletería S.A · Siempre en movimiento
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

export default Registro;
