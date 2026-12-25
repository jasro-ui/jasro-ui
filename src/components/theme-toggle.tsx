import { ContrastIcon } from "lucide-react";

import { m } from "@/paraglide/messages.js";

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={m.toggle_theme()}
      className="icon-button"
    >
      <ContrastIcon />
    </button>
  );
}
