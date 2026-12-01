"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const PreferencesContext = createContext({
  currency: "INR",
  setCurrency: () => {},
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

const CURRENCY_KEY = "webvanta:currency";
const THEME_KEY = "webvanta:theme";

function readStoredTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function PreferencesProvider({ children }) {
  const [currency, setCurrencyState] = useState("INR");
  const [theme, setThemeState] = useState(readStoredTheme);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_KEY);
      if (saved === "INR" || saved === "USD") setCurrencyState(saved);
    } catch {}
  }, []);

  const setCurrency = useCallback((next) => {
    setCurrencyState(next);
    try { localStorage.setItem(CURRENCY_KEY, next); } catch {}
  }, []);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = useMemo(
    () => ({ currency, setCurrency, theme, setTheme, toggleTheme }),
    [currency, setCurrency, theme, setTheme, toggleTheme]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export const usePreferences = () => useContext(PreferencesContext);
