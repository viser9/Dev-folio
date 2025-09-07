"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const shouldBeDark =
      savedTheme === "dark" || (savedTheme === null && systemPrefersDark);

    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);

    // Save preference to localStorage
    localStorage.setItem("theme", next ? "dark" : "light");

    // Debug logging
    console.log("Theme toggled to:", next ? "dark" : "light");
    console.log("HTML classes:", document.documentElement.className);
    console.log("CSS variables:", {
      background: getComputedStyle(document.documentElement).getPropertyValue(
        "--background"
      ),
      foreground: getComputedStyle(document.documentElement).getPropertyValue(
        "--foreground"
      ),
    });
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="px-3 py-1.5 text-sm rounded-md border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
