import React, { useState } from "react";
import {
  User,
  Search,
  Menu,
  X,
  Globe,
} from "lucide-react";

import Logo from "./Logo";
import "./RentNavbar.css";

const translations = {
  ro: {home:"Acasă", fleet:"Flotă", login:"Autentificare / Cont nou", language:"Limbă", open:"Deschide meniul", close:"Închide meniul"},
  ru: {home:"Главная", fleet:"Автопарк", login:"Вход / Регистрация", language:"Язык", open:"Открыть меню", close:"Закрыть меню"},
  it: {
    home: "Home",
    fleet: "La flotta",
    login: "Accedi / Registrati",
    language: "Lingua",
    open: "Apri menu",
    close: "Chiudi menu",
  },

  en: {
    home: "Home",
    fleet: "Our fleet",
    login: "Sign in / Register",
    language: "Language",
    open: "Open menu",
    close: "Close menu",
  },

  fr: {
    home: "Accueil",
    fleet: "Notre flotte",
    login: "Connexion / Inscription",
    language: "Langue",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
  },

  de: {
    home: "Startseite",
    fleet: "Unsere Flotte",
    login: "Anmelden / Registrieren",
    language: "Sprache",
    open: "Menü öffnen",
    close: "Menü schließen",
  },

  es: {
    home: "Inicio",
    fleet: "Nuestra flota",
    login: "Acceder / Registrarse",
    language: "Idioma",
    open: "Abrir menú",
    close: "Cerrar menú",
  },
};

const Navbar = ({
  onHomeClick,
  onAuthClick,
  onSearchClick,
  language = "it",
  onLanguageChange,
  user,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language] || translations.it;

  const handleClick = (action) => {
    setMenuOpen(false);
    action?.();
  };

  return (
    <header className="rent-navbar">
      <div className="rent-navbar-inner">

        {/* LOGO */}
        <button
          type="button"
          className="rent-brand"
          onClick={() => handleClick(onHomeClick)}
          aria-label="Rent-Car Home"
        >
          <Logo />
        </button>

        {/* MENU DESKTOP */}
        <nav className="rent-desktop-menu">
          <button
            type="button"
            onClick={() => handleClick(onHomeClick)}
          >
            {t.home}
          </button>

          <button
            type="button"
            onClick={() => handleClick(onSearchClick)}
          >
            {t.fleet}
          </button>
        </nav>

        {/* AZIONI */}
        <div className="rent-nav-actions">

          {/* SELETTORE LINGUA */}
          <div className="rent-language">
            <Globe size={19} />

            <select
              value={language}
              aria-label={t.language}
              onChange={(e) =>
                onLanguageChange?.(e.target.value)
              }
            >
              <option value="ro">RO</option><option value="ru">RU</option><option value="it">IT</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="de">DE</option>
              <option value="es">ES</option>
            </select>
          </div>

          {/* LOGIN */}
          {!user && (
            <button
              type="button"
              className="rent-login"
              onClick={() => handleClick(onAuthClick)}
            >
              <User size={21} />
              <span>{t.login}</span>
            </button>
          )}

          {/* RICERCA */}
          <button
            type="button"
            className="rent-search"
            aria-label={t.fleet}
            onClick={() => handleClick(onSearchClick)}
          >
            <Search size={20} />
          </button>

          {/* MENU MOBILE */}
          <button
            type="button"
            className="rent-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.close : t.open}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* DROPDOWN MOBILE */}
      {menuOpen && (
        <nav className="rent-mobile-menu">
          <button
            type="button"
            onClick={() => handleClick(onHomeClick)}
          >
            {t.home}
          </button>

          <button
            type="button"
            onClick={() => handleClick(onSearchClick)}
          >
            {t.fleet}
          </button>

          {!user && (
            <button
              type="button"
              onClick={() => handleClick(onAuthClick)}
            >
              <User size={19} />
              {t.login}
            </button>
          )}
        </nav>
      )}
    </header>
  );
};

export default Navbar;