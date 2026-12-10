const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const pool = require("./config/db");

const authRoutes = require("./auth/auth.routes");
const recuperacionRoutes = require("./auth/recuperacion.routes");
const productosRoutes = require('./productos/productos.routes');
const categoriasRoutes = require('./categorias/categorias.routes');
const proveedoresRoutes = require('./proveedores/proveedores.routes');
const clientesRoutes = require('./clientes/clientes.routes');
const serviciosRoutes = require('./servicios/servicios.routes');
const empleadosRoutes = require('./empleados/empleados.routes');
const ordenesRoutes = require('./ordenes/ordenes.routes');
const ventasRoutes = require('./ventas/ventas.routes');
const detalleVentaRoutes = require('./detalle_venta/detalleVenta.routes');




const app = express();

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/recuperacion", recuperacionRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/ordenes', ordenesRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/detalle-venta', detalleVentaRoutes);


app.get("/api", (req, res) => {
    res.status(200).json({
        mensaje: "Api bicicleteria funcionando"
    });
});

app.get("/api/test-db", async (req, res) => {
    try {
        const [filas] = await pool.query(
            "SELECT DATABASE() AS baseDatos"
        );

        res.status(200).json({
            mensaje: "Conexion exitosa con MYSQL",
            baseDatos: filas[0].baseDatos
        });

    } catch (error) {
        console.error("Error de conexion", error.message);

        res.status(500).json({
            mensaje: "No se pudo conectar con MYSQL"
        });
    }
});

module.exports = app;
