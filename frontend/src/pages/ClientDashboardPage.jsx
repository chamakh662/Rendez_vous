import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CalendarCard from "../components/home/CalendarCard";
import CompaniesSection from "../components/home/CompaniesSection";

function ClientDashboardPage({ user, onLogout, goTo, onOpenCompany }) {
  return (
    <div className="home-page">
      <Navbar
        isLoggedIn
        onLogout={onLogout}
        onLogoClick={() => goTo("espace")}
      />

      <main className="hero">
        <div className="hero-content">
          <span className="welcome">Espace Client</span>

          <h1>
            Bienvenue{" "}
            <span>
              {user?.first_name} {user?.last_name} !
            </span>
          </h1>

          <p>
            Vous êtes connecté à votre espace client RendezVousPro.
            Découvrez ci-dessous les professionnels disponibles.
          </p>

          <div className="pro-dashboard-info">
            <CalendarCard icon="👤" title="Mon profil">
              <div className="pro-company-details">
                <p>
                  <strong>Email :</strong> {user?.email}
                </p>

                <p>
                  <strong>Téléphone :</strong> {user?.phone || "-"}
                </p>
              </div>
            </CalendarCard>
          </div>
        </div>
      </main>

      <CompaniesSection onOpenCompany={onOpenCompany} />

      <Footer />
    </div>
  );
}

export default ClientDashboardPage;