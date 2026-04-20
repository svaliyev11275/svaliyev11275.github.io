/* nav.js — active-link highlighting + hamburger close on route change
   Loaded as <script type="module" defer> on every page. */

const path = window.location.pathname.replace(/\/+$/, "") || "/";

document.querySelectorAll("[data-nav-link]").forEach((link) => {
  const href = link.getAttribute("href");
  if (!href) return;
  const linkPath = new URL(href, window.location.href).pathname.replace(/\/+$/, "") || "/";
  if (linkPath === path) {
    link.setAttribute("aria-current", "page");
  }
});

// Close mobile hamburger on navigation
document.querySelectorAll(".site-nav__menu .site-nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    const details = link.closest("details");
    if (details) details.open = false;
  });
});
