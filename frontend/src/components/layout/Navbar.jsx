function Navbar({
  isLoggedIn = false,
  onLogin,
  onRegister,
  onLogout,
  onLogoClick,
  showLinks = true,
}) {
  const handleLogoClick = (event) => {
    event.preventDefault();

    if (onLogoClick) {
      onLogoClick();
      return;
    }

    if (!isLoggedIn) {
      window.location.hash = "accueil";
    }
  };

  return (
    <header className="navbar">
      <a
        href="#accueil"
        className="logo"
        onClick={handleLogoClick}
        aria-label="RendezVousPro - Accueil"
      >
        <span className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
          </svg>
        </span>
        <span>
          RendezVous<span>Pro</span>
        </span>
      </a>

      {!isLoggedIn && showLinks && (
        <nav className="nav-links" aria-label="Navigation principale">
          <a href="#accueil">Accueil</a>
          <a href="#professionnels">Professionnels</a>
          <a href="#about">À propos</a>
        </nav>
      )}

      <div className="nav-buttons">
        {isLoggedIn ? (
          <button
            type="button"
            className="login-btn"
            onClick={onLogout}
          >
            Déconnexion
          </button>
        ) : (
          <>
            <button
              type="button"
              className="login-btn"
              onClick={onLogin}
            >
              Connexion
            </button>

            <button
              type="button"
              className="register-btn"
              onClick={onRegister}
            >
              Inscription
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;