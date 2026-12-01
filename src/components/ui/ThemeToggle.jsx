"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { cn } from "@/lib/cn";

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = usePreferences();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      aria-pressed={mounted ? isDark : undefined}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-surface",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )
      ) : (
        <span className="block w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}