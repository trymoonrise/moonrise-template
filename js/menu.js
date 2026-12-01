/** Full-screen navigation menu. */

import {
  header,
  isMenuOpen,
  isDrawerVisible,
  lockScroll,
  unlockScroll,
  syncInert,
} from "./overlays.js";

export function initMenu({ closeDrawerInstant } = {}) {
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  let menuFocus = null;

  const setMenuOpen = (open) => {
    if (!toggle || !mobileNav) return;
    if (open === isMenuOpen()) return;

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      menuFocus = document.activeElement;
      if (isDrawerVisible()) closeDrawerInstant?.();
      document.documentElement.classList.add("menu-open");
      lockScroll();
      syncInert();
      mobileNav.querySelector("a")?.focus({ preventScroll: true });
      return;
    }

    document.documentElement.classList.remove("menu-open");
    unlockScroll();
    syncInert();
    if (menuFocus && typeof menuFocus.focus === "function") {
      menuFocus.focus({ preventScroll: true });
    }
    menuFocus = null;
  };

  mobileNav?.querySelectorAll("a").forEach((link, i) => {
    link.style.setProperty("--i", String(i));
  });

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  return {
    setMenuOpen,
    toggle,
    header,
    isOpen: isMenuOpen,
  };
}
