
import "./Catalogo.css";

function formatearPrecio(valor) {
    return Number(valor).toLocaleString("es-CO");
}

function ProductoCard({ producto, agregarAlCarrito }) {

    return (

        <div className="col-md-6 col-lg-4 mb-4">

            <div className="card h-100 border-0 shadow-sm producto-card">

                <div className="producto-visual">

                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="img-fluid"
                    />

                    <span className="producto-tipo">
                        {producto.stock} disponibles
                    </span>

                </div>

                <div className="card-body p-4 d-flex flex-column">

                    <h4 className="fw-bold">
                        {producto.nombre}
                    </h4>

                    <p className="text-muted">
                        {producto.descripcion}
                    </p>

                    <h5 className="text-success fw-bold mb-3">
                        ${formatearPrecio(producto.precio)} COP
                    </h5>

                    <button
                        className="btn btn-success mt-auto"
                        onClick={() => agregarAlCarrito(producto)}
                    >
                        <i className="bi bi-cart-plus me-2"></i>
                        Agregar al carrito
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ProductoCard;
