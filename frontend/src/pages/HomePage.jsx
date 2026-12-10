import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
import CompaniesSection from "../components/home/CompaniesSection";

function HomePage({ goTo, onOpenCompany }) {
  return (
    <div className="home-page">
      {/* Barre de navigation */}
      <Navbar
        onLogin={() => goTo("connexion-client")}
        onRegister={() => goTo("inscription-client")}
      />

      <HeroSection
        onRegister={() => goTo("inscription-client")}
        onLogin={() => goTo("connexion-client")}
      />

      {/* Présentation des fonctionnalités */}
      <FeaturesSection />
      <CompaniesSection onOpenCompany={onOpenCompany} />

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