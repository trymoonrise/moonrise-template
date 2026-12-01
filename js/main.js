/**
 * Site entry — wires focused modules.
 *
 * motion.js        Reduced-motion preference
 * overlays.js      Scroll lock, inert, focus trap, transitions
 * errors.js        Site error banner
 * services-data.js Service drawer copy
 * drawer.js        Service detail drawer
 * menu.js          Full-screen menu
 * faq.js           FAQ accordion
 * visit.js         Visit drops + map fallback
 * carousel.js      Review carousel
 * reveal.js        Scroll reveal
 */

import { initMotion } from "./motion.js";
import { trapFocus } from "./overlays.js";
import { initErrors } from "./errors.js";
import { initDrawer } from "./drawer.js";
import { initMenu } from "./menu.js";
import { initFaq } from "./faq.js";
import { initVisit } from "./visit.js";
import { initCarousel } from "./carousel.js";
import { initReveal } from "./reveal.js";
import { bindSiteData } from "./site-bind.js";

bindSiteData();
initMotion();
initErrors();

const api = { menu: null, drawer: null };

api.menu = initMenu({
  closeDrawerInstant: () => api.drawer?.closeDrawer({ instant: true }),
});

api.drawer = initDrawer({
  closeMenu: () => api.menu?.setMenuOpen(false),
});

initFaq();
initVisit();
initCarousel();
initReveal();

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (api.drawer?.isOpen() || api.drawer?.isClosing()) {
      e.preventDefault();
      api.drawer.closeDrawer();
      return;
    }
    if (api.menu?.isOpen()) {
      e.preventDefault();
      api.menu.setMenuOpen(false);
      api.menu.toggle?.focus({ preventScroll: true });
    }
    return;
  }

  if (e.key !== "Tab") return;
  if (api.drawer?.isOpen() && api.drawer.panel) trapFocus(e, api.drawer.panel);
  else if (api.menu?.isOpen() && api.menu.header) trapFocus(e, api.menu.header);
});
