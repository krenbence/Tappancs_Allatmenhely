import { useState } from "react";
import { Link } from "react-router";
import logo from "../../images/Logo.png";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">
        <img src={logo} alt="logo" className="navbar-logo" />
        <span>Tappancs Állatmenhely</span>
      </a>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <Link to="/orokbefogadas" onClick={() => setMenuOpen(false)}>
          Örökbefogadás
        </Link>

        <Link to="/allatleadas" onClick={() => setMenuOpen(false)}>
          Állatleadás
        </Link>

        <a href="#onkentesseg" onClick={() => setMenuOpen(false)}>
          Önkéntesség
        </a>

        <Link to="/kapcsolat" onClick={() => setMenuOpen(false)}>
          Kapcsolat
        </Link>
      </div>

      <a href="/bejelentkezes" className="navbar-login">
        Belépés
      </a>

      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menü megnyitása"
      >
        ☰
      </button>
    </nav>
  );
}
