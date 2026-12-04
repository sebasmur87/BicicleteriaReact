import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer id="contacto" className="text-white py-4" style={{ backgroundColor: "#1b2430" }}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h4 className="fw-bold" style={{ color: "#ff6a1a" }}>
              <i className="bi bi-bicycle me-2"></i>Bicicletería S.A.
            </h4>
            <p className="text-white-50">Bicicletas, accesorios y taller para tu día a día.</p>
          </div>
          <div className="col-md-4">
            <h5>Enlaces de interés</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white text-decoration-none">Inicio</Link></li>
              <li><Link to={{ pathname: "/", hash: "#catalogo" }} className="text-white text-decoration-none">Catálogo</Link></li>
              <li><Link to={{ pathname: "/", hash: "#taller" }} className="text-white text-decoration-none">Taller</Link></li>
              <li><Link to={{ pathname: "/", hash: "#contacto" }} className="text-white text-decoration-none">Contacto</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contáctanos</h5>
            <p className="text-white-50 mb-1">Bogotá, Colombia</p>
            <p className="text-white-50 mb-1">bicicleteriasa.com</p>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p className="mb-0 text-white-50">
            © {new Date().getFullYear()} Bicicleteria S.A. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
