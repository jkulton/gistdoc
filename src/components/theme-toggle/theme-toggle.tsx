import Moon from "./moon";
import Sun from "./sun";

/**
 * Switches between light and dark. The theme itself is applied by the
 * inline script in index.html, which listens for "colorSchemeChange".
 * CSS decides which icon shows, so there's no flash before React loads.
 */
export default function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    window.dispatchEvent(
      new CustomEvent("colorSchemeChange", {
        detail: { colorScheme: isDark ? "light" : "dark", persist: true },
      })
    );
  };

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      <Moon className="icon-moon" aria-hidden="true" />
      <Sun className="icon-sun" aria-hidden="true" />
    </button>
  );
}
