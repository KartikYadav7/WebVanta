"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { cn } from "@/lib/cn";

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = usePreferences();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-surface",
        className
      )}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
