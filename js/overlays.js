/** Shared scroll-lock, inert, focus trap, and view transitions. */

import { prefersReduced } from "./motion.js";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export const header = document.querySelector(".site-header");
export const mainEl = document.getElementById("main");
export const footerEl = document.querySelector(".site-footer");
export const drawer = document.querySelector("[data-service-drawer]");

let scrollLocks = 0;

export const isMenuOpen = () =>
  document.documentElement.classList.contains("menu-open");

export const isDrawerVisible = () =>
  Boolean(drawer?.classList.contains("is-visible"));

export const isDrawerOpen = () =>
  Boolean(drawer?.classList.contains("is-open"));

export function lockScroll() {
  scrollLocks += 1;
  if (scrollLocks > 1) return;
  const gutter = window.innerWidth - document.documentElement.clientWidth;
  if (gutter > 0) {
    document.body.style.paddingRight = `${gutter}px`;
    if (header) header.style.paddingRight = `${gutter}px`;
  }
  document.body.classList.add("scroll-locked");
}

export function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks > 0) return;
  document.body.classList.remove("scroll-locked");
  document.body.style.paddingRight = "";
  if (header) header.style.paddingRight = "";
}

export function syncInert() {
  const menuOpen = isMenuOpen();
  const drawerActive = isDrawerVisible();

  if (menuOpen) {
    mainEl?.setAttribute("inert", "");
    footerEl?.setAttribute("inert", "");
    header?.removeAttribute("inert");
    return;
  }

  if (drawerActive) {
    mainEl?.setAttribute("inert", "");
    footerEl?.setAttribute("inert", "");
    header?.setAttribute("inert", "");
    return;
  }

  mainEl?.removeAttribute("inert");
  footerEl?.removeAttribute("inert");
  header?.removeAttribute("inert");
}

export function getFocusable(root) {
  return Array.from(root.querySelectorAll(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

export function trapFocus(event, root) {
  if (event.key !== "Tab" || !root) return;
  const items = getFocusable(root);
  if (!items.length) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function runTransition(update) {
  const can =
    !prefersReduced && typeof document.startViewTransition === "function";
  if (!can) {
    update();
    return null;
  }
  try {
    return document.startViewTransition(update);
  } catch {
    update();
    return null;
  }
}
