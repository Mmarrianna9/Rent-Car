import FleetPreview from "./components/FleetPreview";
import React, { useState, useEffect } from "react";
import i18n from "./i18n";
import axios from "axios";

import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import VehicleDetail from "./components/VehicleDetail";
import Auth from "./components/Auth";

import "./styles/app.css";

/* =========================
   TRADUZIONI
========================= */

const translations = {
  ro: {fleet:"Flota noastră", description:"Alege mașina potrivită pentru călătoria ta.", member:"Bun venit", logout:"Ieșire", loading:"Se încarcă...", error:"Flota nu este disponibilă momentan.", empty:"Nu sunt mașini disponibile.", details:"Vezi detalii", retry:"Reîncearcă"},
  ru: {fleet:"Наш автопарк", description:"Выберите автомобиль для поездки.", member:"Добро пожаловать", logout:"Выйти", loading:"Загрузка...", error:"Не удалось загрузить автомобили.", empty:"Нет доступных машин.", details:"Подробнее", retry:"Повторить"},
  it: {
    fleet: "La nostra flotta",
    description: "Scegli l’auto perfetta per il tuo viaggio.",
    member: "Benvenuto",
    logout: "Esci",
    loading: "Caricamento delle auto...",
    error: "Impossibile caricare le auto. Riprova più tardi.",
    empty: "Nessuna auto disponibile.",
    details: "Scopri di più",
    retry: "Riprova",
  },

  en: {
    fleet: "Our fleet",
    description: "Choose the perfect car for your journey.",
    member: "Welcome",
    logout: "Log out",
    loading: "Loading vehicles...",
    error: "Unable to load vehicles. Please try again later.",
    empty: "No vehicles available.",
    details: "Discover more",
    retry: "Try again",
  },

  fr: {
    fleet: "Notre flotte",
    description: "Choisissez la voiture idéale pour votre voyage.",
    member: "Bienvenue",
    logout: "Déconnexion",
    loading: "Chargement des véhicules...",
    error: "Impossible de charger les véhicules.",
    empty: "Aucun véhicule disponible.",
    details: "En savoir plus",
    retry: "Réessayer",
  },

  de: {
    fleet: "Unsere Flotte",
    description: "Wähle das perfekte Auto für deine Reise.",
    member: "Willkommen",
    logout: "Abmelden",
    loading: "Fahrzeuge werden geladen...",
    error: "Fahrzeuge konnten nicht geladen werden.",
    empty: "Keine Fahrzeuge verfügbar.",
    details: "Mehr erfahren",
    retry: "Erneut versuchen",
  },

  es: {
    fleet: "Nuestra flota",
    description: "Elige el coche perfecto para tu viaje.",
    member: "Bienvenido",
    logout: "Cerrar sesión",
    loading: "Cargando vehículos...",
    error: "No se pudieron cargar los vehículos.",
    empty: "No hay vehículos disponibles.",
    details: "Más información",
    retry: "Reintentar",
  },
};

/* =========================
   CONFIGURAZIONE API
========================= */

const API_URL =
  process.env.REACT_APP_API_URL || "https://rent-car-hs75.onrender.com";

/* =========================
   APP
========================= */

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /* =========================
     GESTIONE LINGUA
  ========================= */

  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("rentcar-language") || i18n.language?.slice(0,2);

    return Object.prototype.hasOwnProperty.call(
      translations,
      savedLanguage
    )
      ? savedLanguage
      : "it";
  });

  const t = translations[language];

  const handleLanguageChange = (lang) => {
    if (!Object.prototype.hasOwnProperty.call(translations, lang)) {
      return;
    }

    setLanguage(lang);
    localStorage.setItem("rentcar-language", lang);
  };

  useEffect(() => {
    i18n.changeLanguage(["it","en","ro","ru"].includes(language) ? language : "en");
    document.documentElement.lang = language;
    document.title = `Rent-Car | ${t.fleet}`;
  }, [language, t.fleet]);

  /* =========================
     CARICAMENTO AUTOMOBILI
  ========================= */

  const fetchVehicles = React.useCallback(async (signal) => {
    try {
      setLoading(true);
      setError(false);

      const response = await axios.get(
        `${API_URL}/api/vehicles`,
        { timeout: 100000, signal, headers: { "Accept-Language": language } }
      );

      if (!Array.isArray(response.data)) {
        throw new Error("Formato dati non valido");
      }

      if (!signal.aborted) setVehicles(response.data.map(v => ({...v, photoExternal:v.photoExternal || v.photo_external, pricePerDay:v.pricePerDay ?? v.price_per_day})));
    } catch (err) {
      if (signal.aborted) return;
      console.error("Errore caricamento automobili:", err);
      setError(true);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [language]);
  const [attempt, setAttempt] = useState(0);
  const retry = () => setAttempt(n => n + 1);
  useEffect(() => {
    const controller = new AbortController();
    fetchVehicles(controller.signal);
    return () => controller.abort();
  }, [fetchVehicles, attempt]);

  /* =========================
     LOGIN E LOGOUT
  ========================= */

  const handleLoginSuccess = (userData) => {
    setUser(userData.user || userData);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthOpen(false);
  };

  /* =========================
     NAVIGAZIONE
  ========================= */

  const resetToHome = () => {
    setShowResults(false);
    setSelectedVehicle(null);
    setIsAuthOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSearchClick = () => {
    setShowResults(true);
    setSelectedVehicle(null);
    setIsAuthOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleVehicleClick = (vehicle) => {
    setSelectedVehicle(vehicle);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
     GESTIONE IMMAGINI
  ========================= */

  const getImageUrl = (imgName) => {
    if (!imgName) {
      return "/images/costa.png";
    }

    if (imgName.startsWith("http")) {
      return imgName;
    }

    if (imgName.startsWith("/")) {
      return imgName;
    }

    return `/images/${imgName}`;
  };

  /* =========================
     INTERFACCIA
  ========================= */

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        color: "#0b1736",
      }}
    >
      {/* NAVBAR */}

      <Navbar
        onHomeClick={resetToHome}
        onSearchClick={handleSearchClick}
        onAuthClick={() => setIsAuthOpen(true)}
        language={language}
        onLanguageChange={handleLanguageChange}
        user={user}
      />

      {/* LOGIN E REGISTRAZIONE */}

      {isAuthOpen && !user ? (
        <Auth
          onLoginSuccess={handleLoginSuccess}
          language={language}
        />
      ) : (
        <>
          {/* AREA UTENTE */}

          {user && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "18px",
                padding: "15px 5%",
                background: "#f5f7fa",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontWeight: "600",
                  color: "#0b1736",
                }}
              >
                {t.member}, {user.fullname}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="rent-btn-secondary"
                style={{
                  padding: "8px 18px",
                  fontSize: "14px",
                }}
              >
                {t.logout}
              </button>
            </div>
          )}

          <main>
            {/* DETTAGLIO AUTOMOBILE */}

            {selectedVehicle ? (
              <VehicleDetail
                vehicle={vehicles.find(v => v.id === selectedVehicle.id) || selectedVehicle}
                onBack={() => setSelectedVehicle(null)}
                getImageUrl={getImageUrl}
                language={language}
              />
            ) : !showResults ? (
              <>
                {/* NUOVA HERO MULTILINGUE */}

                <HeroCarousel
                  onExplore={handleSearchClick}
                  language={language}
                />
                <FleetPreview
                  vehicles={vehicles} language={language} t={t}
                  loading={loading} error={error} retry={retry}
                  onSelect={handleVehicleClick} getImageUrl={getImageUrl}
                />
              </>
            ) : (
              /* =========================
                 SEZIONE FLOTTA
              ========================= */

              <section
                id="fleet"
                style={{
                  maxWidth: "1440px",
                  margin: "0 auto",
                  padding: "65px 5%",
                  animation: "fadeIn 0.5s ease",
                }}
              >
                {/* TITOLO */}

                <div style={{ marginBottom: "40px" }}>
                  <div
                    style={{
                      width: "65px",
                      height: "4px",
                      backgroundColor: "#0055ff",
                      borderRadius: "10px",
                      marginBottom: "20px",
                    }}
                  />

                  <h1 className="section-title">
                    {t.fleet}
                  </h1>

                  <p className="section-description">
                    {t.description}
                  </p>
                </div>

                {/* CARICAMENTO */}

                {loading ? (
                  <div
                    role="status"
                    style={{
                      padding: "70px 20px",
                      textAlign: "center",
                      color: "#64748b",
                      fontSize: "18px",
                    }}
                  >
                    {t.loading}
                  </div>
                ) : error ? (
                  /* ERRORE BACKEND */

                  <div
                    role="alert"
                    style={{
                      textAlign: "center",
                      padding: "60px 20px",
                      background: "#f5f7fa",
                      borderRadius: "20px",
                    }}
                  >
                    <p
                      style={{
                        color: "#64748b",
                        fontSize: "17px",
                        marginBottom: "22px",
                      }}
                    >
                      {t.error}
                    </p>

                    <button
                      type="button"
                      className="rent-btn-primary"
                      onClick={retry}
                    >
                      {t.retry}
                    </button>
                  </div>
                ) : vehicles.length === 0 ? (
                  /* NESSUNA AUTOMOBILE */

                  <p
                    style={{
                      textAlign: "center",
                      padding: "60px 20px",
                      color: "#64748b",
                    }}
                  >
                    {t.empty}
                  </p>
                ) : (
                  /* GRIGLIA AUTOMOBILI */

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                      gap: "28px",
                    }}
                  >
                    {vehicles.map((vehicle) => (
                      <article
                        key={vehicle.id}
                        className="vehicle-card"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          background: "#ffffff",
                        }}
                      >
                        {/* IMMAGINE AUTO */}

                        <div
                          style={{
                            overflow: "hidden",
                            backgroundColor: "#f5f7fa",
                          }}
                        >
                          <img
                            src={getImageUrl(vehicle.photoExternal)}
                            alt={`${vehicle.brand} ${vehicle.model}`}
                            loading="lazy"
                            style={{
                              width: "100%",
                              height: "230px",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        </div>

                        {/* INFORMAZIONI AUTO */}

                        <div
                          style={{
                            padding: "24px",
                            display: "flex",
                            flexDirection: "column",
                            flex: 1,
                          }}
                        >
                          <h3
                            style={{
                              fontSize: "23px",
                              fontWeight: "750",
                              letterSpacing: "-0.6px",
                              color: "#0b1736",
                              margin: "0 0 24px",
                            }}
                          >
                            {vehicle.brand} {vehicle.model}
                          </h3>

                          <button
                            type="button"
                            className="rent-btn-primary"
                            onClick={() =>
                              handleVehicleClick(vehicle)
                            }
                            style={{
                              width: "100%",
                              marginTop: "auto",
                            }}
                          >
                            {t.details} →
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
