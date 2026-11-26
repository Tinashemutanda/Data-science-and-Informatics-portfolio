
"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const isDark =
      savedTheme === "dark" ||
      (savedTheme === null && prefersDark);

    document.documentElement.classList.toggle(
      "dark",
      isDark
    );

    setDarkMode(isDark);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextTheme = !darkMode;

    document.documentElement.classList.toggle(
      "dark",
      nextTheme
    );

    localStorage.setItem(
      "theme",
      nextTheme ? "dark" : "light"
    );

    setDarkMode(nextTheme);
  }

  if (!mounted) {
    return <div className="h-9 w-9" />;
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        darkMode
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        darkMode
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="interactive-icon inline-flex h-9 w-9 items-center justify-center rounded-lg text-primary transition-colors"
    >
      {darkMode ? (
        <Sun size={19} strokeWidth={1.8} />
      ) : (
        <Moon size={19} strokeWidth={1.8} />
      )}
    </button>
  );
}
