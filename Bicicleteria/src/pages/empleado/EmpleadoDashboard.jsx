
import { useState } from "react"
import Sidebar from "../../components/Sidebar"
import TablaOrdenes from "../../components/TablaOrdenes"
import TablaProductos from "../../components/TablaProductos"
import TablaServicios from "../../components/TablaServicio"
import TablaVentas from "../../components/TablaVentas"
import { obtenerEmpleadoPorId } from "../../utils/empleadosStorage"
import "../admin/Dashboard.css"

const opciones = [
    "Servicios",
    "Inventario",
    "Ventas",
    "Órdenes de taller"
]

const subtitulos = {
    Servicios: "Consulta los servicios disponibles del taller",
    Inventario: "Consulta los productos y las unidades disponibles",
    Ventas: "Consulta y registra las ventas realizadas",
    "Órdenes de taller": "Consulta y gestiona las órdenes del taller"
}

function EmpleadoDashboard({ empleadoId, onLogout }) {
    const [seccion, setSeccion] = useState("Servicios")
    const [empleado] = useState(() => obtenerEmpleadoPorId(empleadoId))

    const nombre = empleado?.nombre ?? "Empleado"

    const iniciales = nombre
        .split(/\s+/)
        .slice(0, 2)
        .map(parte => parte[0]?.toUpperCase())
        .join("")

    return (
        <div className="bk-dashboard">

            <Sidebar
                titulo="Panel del empleado"
                opciones={opciones}
                seccion={seccion}
                cambiarSeccion={setSeccion}
                cerrarSesion={onLogout}
            />

            <main className="bk-main">

                <header className="bk-header">
                    <div>
                        <p className="bk-eyebrow">
                            PANEL DEL EMPLEADO
                        </p>

                        <h1>{seccion}</h1>

                        <p className="bk-subtitle">
                            {subtitulos[seccion]}
                        </p>
                    </div>

                    <div className="bk-user">
                        <span className="bk-avatar">
                            {iniciales}
                        </span>

                        <span>
                            {nombre}
                            <small>
                                {empleado?.cargo ?? "Equipo Pedal Andino"}
                            </small>
                        </span>
                    </div>
                </header>

                {seccion === "Servicios" && (
                    <section className="bk-panel">
                        <TablaServicios esAdmin={false} />
                    </section>
                )}

                {seccion === "Inventario" && (
                    <section className="bk-panel">
                        <TablaProductos />
                    </section>
                )}

                {seccion === "Ventas" && (
                    <section className="bk-panel">
                        <TablaVentas />
                    </section>
                )}

                {seccion === "Órdenes de taller" && (
                    <section className="bk-panel">
                        <TablaOrdenes
                            rol="empleado"
                            usuarioId={empleadoId}
                        />
                    </section>
                )}

                <footer className="bk-footer">
                    Pedal Andino · Proyecto académico React
                </footer>

            </main>
        </div>
    )
}

export default EmpleadoDashboard
