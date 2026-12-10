
import { lazy, Suspense, useState } from "react";
import {
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";

import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";

const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const ClienteDashboard = lazy(() => import("./pages/cliente/ClienteDashboard"));
const EmpleadoDashboard = lazy(() => import("./pages/empleado/EmpleadoDashboard"));
const Login = lazy(() => import("./components/Login"));
const Registro = lazy(() => import("./components/Registro"));
const RestablecerPassword = lazy(() => import("./pages/RestablecerPassword"));

function leerSesion() {
    try {
        const sesion = JSON.parse(
            sessionStorage.getItem("sesionBici") || "null"
        );

        if (!sesion?.token || !sesion?.rol || sesion?.id == null) {
            return null;
        }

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

        sessionStorage.setItem(
            "sesionBici",
            JSON.stringify(nuevaSesion)
        );

        setSesion(nuevaSesion);

        if (rol === "admin") {
            navigate("/admin");
        } else if (rol === "cliente") {
            navigate("/");
        } else if (rol === "empleado") {
            navigate("/empleado");
        }
    };

    const cerrarSesion = () => {
        setSesion(null);
        sessionStorage.removeItem("sesionBici");
        navigate("/");
    };

    return (
        <Suspense fallback={<div>Cargando aplicación...</div>}>
            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            sesion={sesion}
                            onLogin={iniciarSesion}
                            onLogout={cerrarSesion}
                        />
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute sesion={sesion} rolPermitido="admin">
                            <Dashboard onLogout={cerrarSesion} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cliente"
                    element={
                        <ProtectedRoute sesion={sesion} rolPermitido="cliente">
                            <ClienteDashboard
                                clienteId={sesion?.id}
                                onLogout={cerrarSesion}
                            />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/empleado"
                    element={
                        <ProtectedRoute sesion={sesion} rolPermitido="empleado">
                            <EmpleadoDashboard
                                empleadoId={sesion?.id}
                                onLogout={cerrarSesion}
                            />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <Login
                            onLogin={iniciarSesion}
                            sesion={sesion}
                            onLogout={cerrarSesion}
                        />
                    }
                />

                <Route path="/registro" element={<Registro />} />

                <Route
                    path="/restablecer-password"
                    element={<RestablecerPassword />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </Suspense>
    );
}

export default App;
