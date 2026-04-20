/* theme.js — wires the nav theme toggle button.
   The inline <script> in each page's <head> already applied the stored theme
   synchronously to prevent a flash of unwanted theme. This module handles the
   user-facing toggle + persistence. */

const ROOT = document.documentElement;

function currentTheme() {
  if (ROOT.dataset.theme === "dark")  return "dark";
  if (ROOT.dataset.theme === "light") return "light";
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    ROOT.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); }
    catch (err) { console.warn("theme: persist failed", err); }
  } else {
    delete ROOT.dataset.theme;
    try { localStorage.removeItem("theme"); }
    catch (err) { console.warn("theme: persist clear failed", err); }
  }
}

document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
  });
});
