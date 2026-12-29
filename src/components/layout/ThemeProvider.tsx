import type { ReactNode } from "react";
import { useTheme } from "../../hooks/useTheme";
import { ThemeContext } from "../../context/ThemeContext";

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useTheme();

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}
