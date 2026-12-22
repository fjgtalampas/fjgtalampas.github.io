// Light is the default. Dark applies only when the visitor picks it, and the choice is remembered.
// Loaded in <head> without "defer" so a saved dark theme is in place before the first paint.
(() => {
  const root = document.documentElement;
  const saved = () => {
    try { return localStorage.getItem("theme"); } catch { return null; }
  };

  const apply = (dark) => {
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#12161a" : "#f2f1eb");
    document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", String(dark));
  };

  apply(saved() === "dark");

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    apply(root.dataset.theme === "dark");
    button.addEventListener("click", () => {
      const dark = root.dataset.theme !== "dark";
      apply(dark);
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage blocked: this page only */ }
    });
  });

  // Keep pages restored by Back/Forward, and other open tabs, in step with the latest choice.
  window.addEventListener("pageshow", (event) => { if (event.persisted) apply(saved() === "dark"); });
  window.addEventListener("storage", (event) => { if (event.key === "theme") apply(event.newValue === "dark"); });
})();
