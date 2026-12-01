/**
 * Shared nav entry for pages without the home drawer/FAQ/visit UI.
 * Uses the same menu module as the homepage.
 */

import { initMotion } from "./motion.js";
import { trapFocus } from "./overlays.js";
import { initMenu } from "./menu.js";

initMotion();

const menu = initMenu();

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (menu.isOpen()) {
      e.preventDefault();
      menu.setMenuOpen(false);
      menu.toggle?.focus({ preventScroll: true });
    }
    return;
  }

  if (e.key !== "Tab") return;
  if (menu.isOpen() && menu.header) trapFocus(e, menu.header);
});
