import Navbar from "./components/portfolio/Navbar";
import Hero from "./components/portfolio/Hero";
import SobreMi from "./components/portfolio/SobreMi";
import Proyectos from "./components/portfolio/Proyectos";
import Experiencia from "./components/portfolio/Experiencia";
import Tecnologias from "./components/portfolio/Tecnologias";
import Contacto from "./components/portfolio/Contacto";
import Footer from "./components/portfolio/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Fondo decorativo global */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-[-10rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,rgba(37,99,235,0.04)_35%,transparent_70%)] blur-3xl" />
        <div className="absolute right-[-12rem] top-[8rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.07)_0%,rgba(15,23,42,0.03)_38%,transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-14rem] left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(59,130,246,0.03)_34%,transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.94))]" />
      </div>

      <Navbar />

      <Hero />

      <div className="relative">
        <SobreMi />

        <div className="container-site">
          <Proyectos />
          <Experiencia />
          <Tecnologias />
          <Contacto />
        </div>
      </div>

      <Footer />
    </main>
  );
}
