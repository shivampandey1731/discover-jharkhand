import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Auth from "./components/Auth";
import Chatbot from "./components/Chatbot";
import ItineraryView from "./components/ItineraryView";
import MarketplaceView from "./components/MarketplaceView";
import AccommodationsView from "./components/AccommodationsView";
import CultureHistoryView from "./components/CultureHistoryView";
import { AppView, Theme } from "./types";

const App: React.FC = () => {
  const [view, setView] = useState<AppView>("home");
  const [theme, setTheme] = useState<Theme>("dark");

  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    document.body.style.backgroundColor =
      theme === "dark" ? "#0a0a0a" : "#fcfbf7";
  }, [theme]);

  return (
    <>
      <Navbar
        currentView={view}
        setView={setView}
        theme={theme}
        toggleTheme={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
      />

      {!isLoggedIn && view !== "auth" && <Hero theme={theme} />}
      {view === "auth" && <Auth onLogin={() => setView("home")} />}

      {isLoggedIn && view === "itineraries" && <ItineraryView theme={theme} />}
      {isLoggedIn && view === "marketplace" && <MarketplaceView theme={theme} />}
      {isLoggedIn && view === "stays" && <AccommodationsView theme={theme} />}
      {isLoggedIn && view === "culture" && <CultureHistoryView theme={theme} />}
      {isLoggedIn && view === "chatbot" && <Chatbot />}

      <Footer theme={theme} />
    </>
  );
};

export default App;
