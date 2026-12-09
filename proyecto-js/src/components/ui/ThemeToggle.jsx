import { useEffect, useState } from "react";

const getResolvedScheme = () => {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content");
  return content === "dark" ? "dark" : "light";
};

const ThemeToggle = () => {
  const [scheme, setScheme] = useState(getResolvedScheme);

  useEffect(() => {
    const sync = () => setScheme(getResolvedScheme());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const applyScheme = (next) => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    try {
      localStorage.setItem("color-scheme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    meta?.setAttribute("content", next);
    setScheme(next);
  };

  const handleToggle = (e) => {
    const next = scheme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      typeof document.startViewTransition !== "function"
    ) {
      applyScheme(next);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${maxRadius}px`);
    root.classList.add("vt-no-css-transition");

    const transition = document.startViewTransition({
      update: () => applyScheme(next),
      types: ["theme-switch"],
    });

    transition.finished.finally(() => {
      root.classList.remove("vt-no-css-transition");
    });
  };

  const isDark = scheme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`theme-fab ${isDark ? "is-dark" : "is-light"}`}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      <span className="theme-fab-icon" aria-hidden="true">
        {isDark ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </span>
      <span className="theme-fab-label">{isDark ? "Claro" : "Oscuro"}</span>
    </button>
  );
};

export default ThemeToggle;
