
import Navbar from "../components/Navbar";
import Slider from "../components/Slider";
import Catalogo from "../components/Catalogo";
import RegistroBanner from "../components/RegistroBanner";
import Servicios from "../components/Servicios";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

function Home({ sesion, onLogout }) {
    const navigate = useNavigate();

    return (
        <>
            <Navbar
                sesion={sesion}
                onLogout={onLogout}
            />

            <Slider />

            <Catalogo sesion={sesion} />

            <RegistroBanner
                onRegistro={() => navigate("/registro")}
            />

            <Servicios
                sesion={sesion}
                onLogin={() => navigate("/login")}
            />

            <Footer />
        </>
    );
}

export default Home;
