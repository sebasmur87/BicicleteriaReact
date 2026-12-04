
import Navbar from "../components/Navbar"
import Slider from "../components/Slider";
import Catalogo from "../components/Catalogo"
import RegistroBanner from "../components/RegistroBanner";
import Servicios from "../components/Servicios"
import Footer from "../components/Footer"
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const { hash } = useLocation();

  // Desplaza a la sección pedida (#catalogo, #taller, #contacto) o al inicio.
  useEffect(() => {
    const destino = hash ? document.querySelector(hash) : null;
    if (destino) destino.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0 });
  }, [hash]);

  return (
    <>
      <Navbar />
      <Slider />
      {/* <Hero /> */}
      <Catalogo />
      <RegistroBanner onRegistro={() => navigate("/registro")} />
      <Servicios />
      {/* <Contacto /> */}
      <Footer />
    </>
  )
}

export default Home
