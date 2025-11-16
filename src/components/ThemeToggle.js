// src/components/ThemeToggle.js
import React from "react";

export default function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";

  function toggle() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="px-3 py-1 rounded-md border dark:border-gray-600 text-sm transition"
      >
        {isDark ? "Light" : "Dark"}
      </button>
    </div>
  );
}
