import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getTheme, toggleTheme, type Theme } from "../lib/theme";

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>("light");

  // Sync to the class the no-flash script already applied (avoids hydration flash).
  useEffect(() => {
    setThemeState(getTheme());
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setThemeState(toggleTheme())}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:bg-paper-dim hover:text-ink dark:border-white/12 dark:text-paper/70 dark:hover:bg-white/5 dark:hover:text-paper"
    >
      {isDark ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
    </button>
  );
}
