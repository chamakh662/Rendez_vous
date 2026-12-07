
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CalendarCard from "../components/home/CalendarCard";

function ProDashboardPage({ user, onLogout, goTo }) {
  return (
    <div className="home-page">
      <Navbar isLoggedIn onLogout={onLogout} />

      <main className="hero">
        <div className="hero-content">
          <span className="welcome">Espace Professionnel</span>

          <h1>
            Bienvenue{" "}
            <span>
              {user?.first_name} {user?.last_name} !
            </span>
          </h1>

          <p>
            Vous êtes connecté à votre espace professionnel
            RendezVousPro. Gérez votre activité simplement
            et efficacement.
          </p>

          <div className="pro-dashboard-info">
            <CalendarCard
              icon="🏢"
              title={user?.company_name || "Votre entreprise"}
            >
              <div className="pro-company-details">
                <p>
                  <strong>Email :</strong> {user?.email}
                </p>

                <p>
                  <strong>Statut :</strong>
                  <span className="pro-status"> Actif</span>
                </p>
              </div>
            </CalendarCard>
          </div>

          <div className="hero-buttons">
            <button
              type="button"
              className="register-btn"
              onClick={() => goTo("services")}
            >
              Gérer mes services
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProDashboardPage;
