import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/admin/Dashboard";
import ClienteDashboard from "./pages/cliente/ClienteDashboard";
import EmpleadoDashboard from "./pages/empleado/EmpleadoDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./components/login";
import Registro from "./components/Registro";
import RestablecerPassword from "./pages/RestablecerPassword";

// Ruta del panel que corresponde a cada rol.
const RUTA_POR_ROL = {
  admin: "/admin",
  empleado: "/empleado",
  cliente: "/cliente"
};

function leerSesion() {
  try {
    const sesion = JSON.parse(sessionStorage.getItem("sesionBici") || "null");
    if (!sesion?.token || !sesion?.rol || sesion?.id == null) return null;
    return sesion;
  } catch {
    return null;
  }
}

function App() {
  const [sesion, setSesion] = useState(leerSesion);
  const navigate = useNavigate();

  const iniciarSesion = (rol, id, token) => {
    const nuevaSesion = { rol, id, token };

    sessionStorage.setItem("sesionBici", JSON.stringify(nuevaSesion));
    setSesion(nuevaSesion);
    navigate(RUTA_POR_ROL[rol] || "/");
  };

  const cerrarSesion = () => {
    setSesion(null);
    sessionStorage.removeItem("sesionBici");
    navigate("/");
  };

  // Si ya hay sesión, /login y /registro llevan directo al panel del rol.
  const destinoSiHaySesion = sesion ? RUTA_POR_ROL[sesion.rol] || "/" : null;

  return (
    <Routes>
      <Route path="/" element={<Home onLogin={iniciarSesion} />} />

      <Route path="/admin" element={
        <ProtectedRoute sesion={sesion} rolPermitido="admin">
          <Dashboard onLogout={cerrarSesion} />
        </ProtectedRoute>
      } />

      <Route path="/cliente" element={
        <ProtectedRoute sesion={sesion} rolPermitido="cliente">
          <ClienteDashboard clienteId={sesion?.id} token={sesion?.token} onLogout={cerrarSesion} />
        </ProtectedRoute>
      } />

      <Route path="/empleado" element={
        <ProtectedRoute sesion={sesion} rolPermitido="empleado">
          <EmpleadoDashboard empleadoId={sesion?.id} token={sesion?.token} onLogout={cerrarSesion} />
        </ProtectedRoute>
      } />

      <Route
        path="/login"
        element={destinoSiHaySesion ? <Navigate to={destinoSiHaySesion} replace /> : <Login onLogin={iniciarSesion} />}
      />
      <Route
        path="/registro"
        element={destinoSiHaySesion ? <Navigate to={destinoSiHaySesion} replace /> : <Registro />}
      />

      {/* Ruta para restablecer la contraseña */}
      <Route path="/restablecer-password" element={<RestablecerPassword />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
