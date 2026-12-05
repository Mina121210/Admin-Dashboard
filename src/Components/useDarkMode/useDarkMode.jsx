
import { useState, useEffect } from "react";

function getSavedDarkMode() {
  try {
    return localStorage.getItem("darkMode") === "true";
  } catch {
    return false;
  }
}

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(getSavedDarkMode);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);

    try {
      localStorage.setItem("darkMode", String(darkMode));
    } catch {
      // localStorage not available
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return { darkMode, toggleDarkMode };
}

export default useDarkMode;