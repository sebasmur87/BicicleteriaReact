
import { useEffect, useState } from "react"
import Sidebar from "../../components/Sidebar"
import TablaOrdenes from "../../components/TablaOrdenes"
import TablaProductos from "../../components/TablaProductos"
import TablaServicios from "../../components/TablaServicio"
import { obtenerPerfilAPI } from "../../services/authService"
import "../admin/Dashboard.css"

const opciones = ["Servicios", "Inventario"]

const subtitulos = {
    Servicios: "Consulta los servicios disponibles del taller",
    // "Órdenes de taller": "Consulta y gestiona las órdenes del taller",
    Inventario: "Consulta los productos y las unidades disponibles"
}

function EmpleadoDashboard({ token, onLogout }) {
    const [seccion, setSeccion] = useState("Servicios")
    const [empleado, setEmpleado] = useState(null)

    useEffect(() => {
        obtenerPerfilAPI(token).then(setEmpleado).catch(() => setEmpleado(null))
    }, [token])

    const nombre = empleado ? `${empleado.nombre} ${empleado.apellido}`.trim() : "Empleado"
    const iniciales = nombre.split(/\s+/).slice(0, 2).map(parte => parte[0]?.toUpperCase()).join("")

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
                        <p className="bk-eyebrow">PANEL DEL EMPLEADO</p>
                        <h1>{seccion}</h1>
                        <p className="bk-subtitle">{subtitulos[seccion]}</p>
                    </div>

                    <div className="bk-user">
                        <span className="bk-avatar">{iniciales}</span>
                        <span>
                            {nombre}
                            <small>Equipo Bicicletería S.A</small>
                        </span>
                    </div>
                </header>

                {seccion === "Servicios" && (
                    <section className="bk-panel">
                        <TablaServicios esAdmin={false} />
                    </section>
                )}

                {/* {seccion === "Órdenes de taller" && (
                    <section className="bk-panel">
                        <TablaOrdenes rol="empleado" usuarioId={empleadoId} />
                    </section>
                )} */}

                {seccion === "Inventario" && (
                    <section className="bk-panel">
                        <TablaProductos />
                    </section>
                )}

                <footer className="bk-footer">
                    Bicicletería S.A · Proyecto académico React
                </footer>
            </main>
        </div>
    )
}

export default EmpleadoDashboard
