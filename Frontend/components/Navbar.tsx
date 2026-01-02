import React from "react";
import { AppView, Theme } from "../types";

interface Props {
  currentView: AppView;
  setView: (v: AppView) => void;
  theme: Theme;
  toggleTheme: () => void;
}

const Navbar: React.FC<Props> = ({ currentView, setView, theme, toggleTheme }) => {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-white/10 backdrop-blur rounded-full px-6 py-3 flex justify-between">

        <span
          className="text-white font-bold cursor-pointer"
          onClick={() => setView("home")}
        >
          Discover Jharkhand
        </span>

        {isLoggedIn && (
          <div className="flex gap-6 text-sm text-white">
            <button onClick={() => setView("itineraries")}>Planners</button>
            <button onClick={() => setView("marketplace")}>Shops</button>
            <button onClick={() => setView("stays")}>Stays</button>
            <button onClick={() => setView("culture")}>History</button>
            <button onClick={() => setView("chatbot")}>AI Guide</button>
          </div>
        )}

        <div className="flex gap-4">
          <button onClick={toggleTheme}>{theme === "dark" ? "🌞" : "🌙"}</button>

          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                setView("home");
              }}
              className="text-red-400"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setView("auth")}
              className="text-emerald-400"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
