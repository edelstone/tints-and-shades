(() => {
  const storageKey = "theme";
  const root = document.documentElement;
  const toggle = document.getElementById("darkmode-toggle");
  const toggleText = document.getElementById("darkmode-text-toggle");

  const getStoredTheme = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  };

  const setStoredTheme = (theme) => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (e) {
      // ignore
    }
  };

  const applyTheme = (theme, persist = false) => {
    const isDark = theme === "dark";
    root.dataset.theme = isDark ? "dark" : "light";
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.dataset.themeState = isDark ? "dark" : "light";
      toggle.setAttribute("aria-label", isDark ? "Light mode" : "Dark mode");
    }
    if (toggleText) toggleText.innerText = isDark ? "Light mode" : "Dark mode";
    if (persist) setStoredTheme(theme);
  };

  const preferred = getStoredTheme();
  const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = preferred || (systemPrefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  const ensureThemeApplied = () => {
    const storedTheme = getStoredTheme();
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = storedTheme || (prefersDark ? "dark" : "light");
    if (nextTheme === "dark" && root.dataset.theme !== "dark") {
      applyTheme("dark");
      return;
    }
    if (nextTheme === "light" && root.dataset.theme !== "light") {
      applyTheme("light");
    }
  };

  const observer = new MutationObserver(() => {
    ensureThemeApplied();
  });
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  if (toggle) {
    toggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
    });
  }
})();