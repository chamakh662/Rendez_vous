
import { useState } from "react";

// Styles
import "./styles/home.css";
import "./styles/login.css";
import "./styles/register.css";
import "./styles/otp.css";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import OtpPage from "./pages/OtpPage";
import ProDashboardPage from "./pages/ProDashboardPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminPendingCompaniesPage from "./pages/AdminPendingCompaniesPage";
import ServicesPage from "./pages/ServicesPage";

// Services
import { getStoredUser, clearSession } from "./services/authService";

function App() {
  const storedUser = getStoredUser();
  const [user, setUser] = useState(storedUser);

  const [page, setPage] = useState(() => {
    if (!storedUser) return "accueil";
    return storedUser.role === "admin" ? "admin-espace" : "espace";
  });

  const [otp, setOtp] = useState({
    email: "",
    purpose: "",
    registrationData: null,
  });

  const goTo = (destination) => {
    setPage(destination || "accueil");
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    goTo("accueil");
  };

  const handleAdminLoginSuccess = (userData) => {
    if (!userData || userData.role !== "admin") {
      clearSession();
      setUser(null);
      goTo("accueil");
      return;
    }

    setUser(userData);
    goTo("admin-espace");
  };

  switch (page) {
    case "accueil":
      return <HomePage goTo={goTo} />;

    case "inscription":
      return (
        <RegisterPage
          goTo={goTo}
          onOtpRequired={(registrationData) => {
            setOtp({
              email: registrationData.formData.email,
              purpose: "register",
              registrationData,
            });
            goTo("otp");
          }}
        />
      );

    case "connexion":
      return (
        <LoginPage
          goTo={goTo}
          onOtpRequired={(email) => {
            setOtp({
              email,
              purpose: "login",
              registrationData: null,
            });
            goTo("otp");
          }}
        />
      );

    case "admin-login":
      return (
        <AdminLoginPage
          goTo={goTo}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      );

    case "otp":
      return (
        <OtpPage
          {...otp}
          goTo={goTo}
          onLoginSuccess={(userData) => {
            setUser(userData);
            goTo("espace");
          }}
        />
      );

    case "espace":
      if (!user || user.role === "admin") {
        return <HomePage goTo={goTo} />;
      }

      return (
        <ProDashboardPage
          user={user}
          onLogout={handleLogout}
          goTo={goTo}
        />
      );

    case "services":
      if (!user || user.role !== "professional") {
        return <HomePage goTo={goTo} />;
      }

      return (
        <ServicesPage
          user={user}
          goTo={goTo}
          onLogout={handleLogout}
        />
      );

    case "admin-espace":
      if (!user || user.role !== "admin") {
        return <HomePage goTo={goTo} />;
      }

      return <AdminPendingCompaniesPage onLogout={handleLogout} />;

    default:
      return <HomePage goTo={goTo} />;
  }
}

export default App;
