import { NavLink } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

function Navbar() {
  const { theme, toggleTheme } = useSettings();

  return (
    <nav className="navbar">
      <h2>🌤️ Weather App</h2>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
