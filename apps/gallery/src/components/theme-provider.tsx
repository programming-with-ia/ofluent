"use client";

import { accentTokens, fluentColors } from "@ofluent/ui/lib/theme";
import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

const AccentContext = createContext({
  accent: "reference",
  setAccent: (_accent: string) => {},
});

function AccentProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [accent, setAccent] = useState("reference");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("ofluent-reference-accent");
      if (fluentColors.some((color) => color.value === stored))
        setAccent(stored as string);
    } catch {
      /* Storage is optional in restricted browser contexts. */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || !resolvedTheme) return;
    if (accent === "reference") {
      for (const property of [
        "--primary",
        "--primary-hover",
        "--primary-active",
        "--primary-foreground",
      ])
        document.documentElement.style.removeProperty(property);
    } else {
      for (const [property, value] of Object.entries(
        accentTokens(accent, resolvedTheme === "dark"),
      )) {
        document.documentElement.style.setProperty(property, value);
      }
    }
    try {
      localStorage.setItem("ofluent-reference-accent", accent);
    } catch {
      /* Keep in-memory theming available. */
    }
  }, [accent, loaded, resolvedTheme]);

  return (
    <AccentContext.Provider value={{ accent, setAccent }}>
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  return useContext(AccentContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="ofluent-theme"
    >
      <AccentProvider>{children}</AccentProvider>
    </NextThemeProvider>
  );
}
