import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

const STORAGE_KEY = "portfolio-theme";

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialPreference(): ThemePreference {
  try {
    const storedPreference = localStorage.getItem(STORAGE_KEY);

    if (
      storedPreference === "light" ||
      storedPreference === "dark" ||
      storedPreference === "system"
    ) {
      return storedPreference;
    }
  } catch {
    // Fall back to system preference if storage is unavailable.
  }

  return "system";
}

export function useTheme() {
  const [preference, setPreference] =
    useState<ThemePreference>(getInitialPreference);

  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme);

  // Track operating system theme changes.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Resolve the active theme.
  const resolvedTheme: Theme =
    preference === "system" ? systemTheme : preference;

  // Apply the resolved theme to the document.
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", resolvedTheme === "dark");
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  // Persist the user's preference.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Theme selection still works if storage is unavailable.
    }
  }, [preference]);

  return {
    preference,
    resolvedTheme,
    setPreference,
  };
}
