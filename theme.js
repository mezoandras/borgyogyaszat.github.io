(() => {
  const root = document.documentElement;
  const systemTheme = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
  const labels = {
    hu: { dark: "Sötét mód bekapcsolása", light: "Világos mód bekapcsolása" },
    en: { dark: "Turn on dark mode", light: "Turn on light mode" },
    "sr-Latn": { dark: "Uključite tamni režim", light: "Uključite svetli režim" },
    ro: { dark: "Activați modul întunecat", light: "Activați modul luminos" }
  };

  const updateButtons = (theme) => {
    const copy = labels[root.lang] || labels.hu;
    const isDark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const label = isDark ? copy.light : copy.dark;
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", label);
      button.title = label;
    });
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#0b171c" : "#0f5463");
    }
    updateButtons(theme);
  };

  // Alapértelmezetten és újratöltéskor mindig a készülék beállítása érvényesül.
  applyTheme(systemTheme?.matches ? "dark" : "light");

  const createToggle = () => {
    const button = document.createElement("button");
    button.className = "theme-toggle";
    button.type = "button";
    button.dataset.themeToggle = "";
    button.innerHTML = `
      <svg class="moon-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path>
      </svg>
      <svg class="sun-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.42-1.42"></path>
      </svg>
    `;
    return button;
  };

  const init = () => {
    const footer = document.querySelector(".site-footer .wrap");
    if (footer && !footer.querySelector("[data-theme-toggle]")) {
      const languageNav = footer.querySelector("nav");
      const button = createToggle();
      if (languageNav) {
        // A nyelvválasztó és a témaváltó vizuálisan egy csoportot alkot.
        const controls = document.createElement("div");
        controls.className = "footer-theme-controls";
        languageNav.parentElement.insertBefore(controls, languageNav);
        controls.append(languageNav, button);
      } else {
        footer.append(button);
      }
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      if (button.dataset.themeInitialized === "true") return;
      button.dataset.themeInitialized = "true";
      button.addEventListener("click", () => {
        // Ideiglenes kézi felülbírálat; újratöltéskor a készülék beállítása érvényesül.
        applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
      });
    });
    applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  // A készülék témabeállításának változása mindig érvényesül.
  const followSystemTheme = (event) => {
    applyTheme(event.matches ? "dark" : "light");
  };
  if (systemTheme?.addEventListener) {
    systemTheme.addEventListener("change", followSystemTheme);
  } else {
    systemTheme?.addListener?.(followSystemTheme);
  }
})();
