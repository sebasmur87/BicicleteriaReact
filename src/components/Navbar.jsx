
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css'

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bici-navbar sticky-top">
            <div className="container">
                <Link to="/" className="navbar-brand fw-bold">
                    <i className="bi bi-bicycle me-2"></i>
                    Bicicletería S.A.
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                    aria-label="Abrir menú"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="menu">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item"><Link to={{ pathname: "/", hash: "" }} className="nav-link">Inicio</Link></li>
                        <li className="nav-item"><Link to={{ pathname: "/", hash: "#catalogo" }} className="nav-link">Catálogo</Link></li>
                        <li className="nav-item"><Link to={{ pathname: "/", hash: "#taller" }} className="nav-link">Taller</Link></li>
                        <li className="nav-item"><Link to={{ pathname: "/", hash: "#contacto" }} className="nav-link">Contacto</Link></li>
                    </ul>

                    <button
                        type="button"
                        className="btn ms-lg-3 btn-ingresar"
                        onClick={() => navigate("/login")}
                    >
                        Iniciar sesión
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
