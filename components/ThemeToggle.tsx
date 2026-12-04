"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // Storage can be blocked; the toggle still works for this visit.
    window.dispatchEvent(new Event("themechange"));
  };

  // Both icons are rendered and CSS shows one, so server and client markup match.
  return (
    <button type="button" className="theme" onClick={toggle} aria-label="Switch between light and dark theme">
      <span className="to-light" aria-hidden="true">☀️</span>
      <span className="to-dark" aria-hidden="true">🌙</span>
    </button>
  );
}
