
import { useEffect, useState } from "react";
import ProductoCard from "./ProductoCard";
import { listarCatalogoAPI } from "../services/productos.Service";
import { comprarAPI } from "../services/ventas.Service";
import "./Catalogo.css";

function Catalogo({ sesion }) {

    console.log("Sesión recibida en catálogo:", sesion);
    console.log("Rol recibido:", sesion?.rol);

    const [destacados, setDestacados] = useState([]);
    const [carrito, setCarrito] = useState([]);

    const [cargando, setCargando] = useState(true);
    const [comprando, setComprando] = useState(false);
    const [mostrarCarrito, setMostrarCarrito] = useState(false);

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    // Cargar productos desde la base de datos
    useEffect(() => {

        async function cargarProductos() {
            try {
                const productos = await listarCatalogoAPI();
                setDestacados(productos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        }

        cargarProductos();

    }, []);

    // Agregar productos al carrito
    function agregarAlCarrito(producto) {

        setError("");
        setMensaje("");

        const existente = carrito.find(
            item => item.id_producto === producto.id_producto
        );

        if (existente && existente.cantidad >= producto.stock) {
            setError("No hay más existencias de este producto.");
            return;
        }

        setCarrito(anterior => {

            const productoExiste = anterior.find(
                item => item.id_producto === producto.id_producto
            );

            if (productoExiste) {
                return anterior.map(item =>
                    item.id_producto === producto.id_producto
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            return [
                ...anterior,
                { ...producto, cantidad: 1 }
            ];
        });
    }

    // Cambiar cantidad de productos
    function cambiarCantidad(id, cantidad) {

        const nuevaCantidad = Math.min(
            destacados.find(p => p.id_producto === id)?.stock || 1,
            Math.max(1, Number(cantidad) || 1)
        );

        setCarrito(anterior =>
            anterior.map(item =>
                item.id_producto === id
                    ? { ...item, cantidad: nuevaCantidad }
                    : item
            )
        );
    }

    // Eliminar producto del carrito
    function eliminarDelCarrito(id) {

        setCarrito(anterior =>
            anterior.filter(item => item.id_producto !== id)
        );
    }

    // Calcular total de la compra
    const total = carrito.reduce(
        (suma, producto) =>
            suma + Number(producto.precio) * producto.cantidad,
        0
    );

    // Cantidad total de unidades
    const cantidadProductos = carrito.reduce(
        (suma, producto) => suma + producto.cantidad,
        0
    );

    // Confirmar compra
    async function confirmarCompra() {

        setError("");
        setMensaje("");

        if (!sesion || sesion.rol !== "cliente") {
            setError("Debes iniciar sesión como cliente para comprar.");
            return;
        }

        if (carrito.length === 0) {
            setError("Tu carrito está vacío.");
            return;
        }

        try {

            setComprando(true);

            const resultado = await comprarAPI(
                carrito.map(producto => ({
                    id_producto: producto.id_producto,
                    cantidad: producto.cantidad
                }))
            );

            setMensaje(
                `Compra registrada correctamente. Número de venta: ${resultado.venta.id_venta}`
            );

            setCarrito([]);
            setMostrarCarrito(false);

            const productosActualizados = await listarCatalogoAPI();
            setDestacados(productosActualizados);

        } catch (error) {

            setError(error.message);

        } finally {

            setComprando(false);

        }
    }

    return (

        <section className="py-5 bg-light" id="catalogo">

            <div className="container">

                <h2 className="text-center fw-bold mb-3">
                    Nuestro catálogo
                </h2>

                <p className="text-center text-muted mb-5">
                    Encuentra los productos que necesitas para tu bicicleta.
                </p>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {mensaje && (
                    <div className="alert alert-success">
                        {mensaje}
                    </div>
                )}

                {/* Productos */}
                <div className="row">

                    {cargando ? (

                        <p className="text-center">
                            Cargando productos...
                        </p>

                    ) : destacados.length > 0 ? (

                        destacados.map(producto => (

                            <ProductoCard
                                key={producto.id_producto}
                                producto={producto}
                                agregarAlCarrito={agregarAlCarrito}
                            />

                        ))

                    ) : (

                        <p className="text-center">
                            No hay productos disponibles.
                        </p>

                    )}

                </div>

            </div>

            {/* Botón flotante del carrito */}
            <button
                className="boton-carrito"
                onClick={() => setMostrarCarrito(true)}
                aria-label="Abrir carrito de compras"
            >
                <i className="bi bi-cart3"></i>

                <span>Carrito</span>

                {cantidadProductos > 0 && (
                    <span className="contador-carrito">
                        {cantidadProductos}
                    </span>
                )}
            </button>

            {/* Fondo oscuro */}
            {mostrarCarrito && (

                <div
                    className="fondo-carrito"
                    onClick={() => setMostrarCarrito(false)}
                ></div>

            )}

            {/* Panel lateral */}
            <aside
                className={`panel-carrito ${mostrarCarrito ? "panel-carrito-visible" : ""}`}
                aria-hidden={!mostrarCarrito}
            >

                <div className="encabezado-carrito">

                    <h4>
                        <i className="bi bi-cart3 me-2"></i>
                        Mi carrito ({cantidadProductos})
                    </h4>

                    <button
                        className="cerrar-carrito"
                        onClick={() => setMostrarCarrito(false)}
                        aria-label="Cerrar carrito"
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>

                </div>

                <div className="contenido-carrito">

                    {carrito.length === 0 ? (

                        <div className="carrito-vacio">

                            <i className="bi bi-cart-x"></i>

                            <h5>Tu carrito está vacío</h5>

                            <p>
                                Agrega productos del catálogo para comenzar.
                            </p>

                        </div>

                    ) : (

                        carrito.map(producto => (

                            <div
                                className="producto-carrito"
                                key={producto.id_producto}
                            >

                                <img
                                    src={producto.imagen}
                                    alt={producto.nombre}
                                />

                                <div className="datos-carrito">

                                    <h6>{producto.nombre}</h6>

                                    <p>
                                        ${Number(producto.precio).toLocaleString("es-CO")} COP
                                    </p>

                                    <div className="controles-cantidad">

                                        <button
                                            onClick={() =>
                                                cambiarCantidad(
                                                    producto.id_producto,
                                                    producto.cantidad - 1
                                                )
                                            }
                                            disabled={producto.cantidad <= 1}
                                        >
                                            -
                                        </button>

                                        <span>{producto.cantidad}</span>

                                        <button
                                            onClick={() =>
                                                cambiarCantidad(
                                                    producto.id_producto,
                                                    producto.cantidad + 1
                                                )
                                            }
                                            disabled={producto.cantidad >= producto.stock}
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                <button
                                    className="eliminar-carrito"
                                    onClick={() =>
                                        eliminarDelCarrito(producto.id_producto)
                                    }
                                    aria-label={`Eliminar ${producto.nombre}`}
                                >
                                    <i className="bi bi-trash"></i>
                                </button>

                            </div>

                        ))

                    )}

                </div>

                {/* Total y confirmación */}
                {carrito.length > 0 && (

                    <div className="pie-carrito">

                        <div className="total-carrito">
                            <span>Total:</span>

                            <strong>
                                ${total.toLocaleString("es-CO")} COP
                            </strong>
                        </div>

                        <button
                            className="btn btn-success w-100"
                            onClick={confirmarCompra}
                            disabled={comprando}
                        >
                            {comprando
                                ? "Procesando compra..."
                                : "Confirmar compra"
                            }
                        </button>

                    </div>

                )}

            </aside>

        </section>

    );

}

export default Catalogo;
