"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

const ThemeContext = createContext({
  theme: "system" as Theme,
  setTheme: (_theme: Theme) => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const saved = localStorage.getItem("bi-diary-theme") as Theme | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      root.dataset.theme = resolved;
      root.style.colorScheme = resolved;
    };
    localStorage.setItem("bi-diary-theme", theme);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);
  const next: Theme = theme === "system" ? "light" : theme === "light" ? "dark" : "system";
  const labels = { system: "Theo hệ thống", light: "Chế độ sáng", dark: "Chế độ tối" };
  const icons = { system: "◐", light: "☼", dark: "☾" };

  return (
    <button className="theme-switch" onClick={() => setTheme(next)} aria-label={`${labels[theme]}. Bấm để chuyển đổi`}>
      <span aria-hidden="true">{icons[theme]}</span>
      <small>{labels[theme]}</small>
    </button>
  );
}
