/* theme.js — wires the nav theme switch (role="switch" toggle).
   The inline <script> in each page's <head> already applied the stored theme
   synchronously to prevent a flash of unwanted theme. This module handles
   the user-facing toggle + persistence + ARIA state. */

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

function reflectState() {
  const isDark = currentTheme() === "dark";
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-checked", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  });
}

reflectState();

document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
    reflectState();
  });
});

// Track OS preference changes — reflect if user hasn't picked an override.
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", reflectState);
