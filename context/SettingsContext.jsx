import { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const SettingsContext = createContext(null);

// Holds the temperature unit and theme so every page and component can use them.
export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("unit", "C");
  const [theme, setTheme] = useLocalStorage("theme", "light");

  // Put the theme on the <html> tag so CSS variables can react to it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleUnit = () => setUnit(unit === "C" ? "F" : "C");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <SettingsContext.Provider value={{ unit, theme, toggleUnit, toggleTheme }}>
      {children}
    </SettingsContext.Provider>
  );
}

// Small helper hook so components can write: const { unit } = useSettings();
export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside SettingsProvider");
  return context;
}
