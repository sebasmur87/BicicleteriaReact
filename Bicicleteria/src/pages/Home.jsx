
import Navbar from "../components/Navbar"
import Slider from "../components/Slider";
import Catalogo from "../components/Catalogo"
import RegistroBanner from "../components/RegistroBanner";
import Servicios from "../components/Servicios"
import Footer from "../components/Footer"
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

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
