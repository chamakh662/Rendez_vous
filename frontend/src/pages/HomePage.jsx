
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
import ServicesSection from "../components/home/ServicesSection";

function HomePage({ goTo }) {
  return (
    <div className="home-page">
      {/* Barre de navigation */}
      <Navbar
        onLogin={() => goTo("connexion")}
        onRegister={() => goTo("inscription")}
      />

      {/* Section principale */}
      <HeroSection
        onRegister={() => goTo("inscription")}
        onLogin={() => goTo("connexion")}
      />

      {/* Présentation des fonctionnalités */}
      <FeaturesSection />
      <ServicesSection />

      {/* Accès administrateur */}
      <section className="home-admin-section">
        <button
          type="button"
          className="home-admin-button"
          onClick={() => goTo("admin-login")}
        >
          Administration
        </button>
      </section>

      {/* Pied de page */}
      <Footer id="about" />
    </div>
  );
}

export default HomePage;
