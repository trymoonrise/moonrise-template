/** Service detail drawer open/close. */

import { prefersReduced } from "./motion.js";
import { services } from "./services-data.js";
import {
  drawer,
  isDrawerOpen,
  isDrawerVisible,
  isMenuOpen,
  lockScroll,
  unlockScroll,
  syncInert,
  runTransition,
} from "./overlays.js";

export function initDrawer({ closeMenu } = {}) {
  if (!drawer) {
    return {
      openDrawer() {},
      closeDrawer() {},
      isOpen: () => false,
      isClosing: () => false,
      panel: null,
    };
  }

  const panel = drawer.querySelector(".service-drawer-panel");
  const closeBtn = drawer.querySelector(".service-drawer-close");
  const imageEl = drawer.querySelector("[data-service-image]");
  const eyebrowEl = drawer.querySelector("[data-service-eyebrow]");
  const titleEl = drawer.querySelector("[data-service-title]");
  const copyEl = drawer.querySelector("[data-service-copy]");
  const listEl = drawer.querySelector("[data-service-list]");

  let drawerFocus = null;
  let closeBtnTimer = null;
  let closeTimer = null;
  let drawerClosing = false;

  const fillDrawer = (data) => {
    if (imageEl) {
      imageEl.src = data.image;
      imageEl.alt = data.title;
      imageEl.decoding = "async";
    }
    if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
    if (titleEl) titleEl.textContent = data.title;
    if (copyEl) copyEl.textContent = data.copy;
    if (listEl) {
      listEl.replaceChildren();
      data.points.forEach((item) => {
        const tag = document.createElement("span");
        tag.className = "service-drawer-tag-item";
        tag.textContent = item;
        listEl.appendChild(tag);
      });
    }
  };

  const finishCloseDrawer = () => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    drawerClosing = false;
    drawer.classList.remove("is-visible", "is-animating");
    drawer.setAttribute("aria-hidden", "true");
    if (imageEl) {
      imageEl.removeAttribute("src");
      imageEl.alt = "";
    }
    unlockScroll();
    syncInert();
    if (!isMenuOpen() && drawerFocus && typeof drawerFocus.focus === "function") {
      drawerFocus.focus({ preventScroll: true });
    }
    drawerFocus = null;
  };

  const closeDrawer = (opts = {}) => {
    if (!isDrawerVisible()) return;
    if (!isDrawerOpen() && !opts.instant && !drawerClosing) return;

    if (closeBtnTimer) {
      window.clearTimeout(closeBtnTimer);
      closeBtnTimer = null;
    }
    closeBtn?.classList.remove("is-in");
    drawerClosing = true;

    const applyClose = () => {
      drawer.classList.remove("is-open");
    };

    if (opts.instant || prefersReduced) {
      applyClose();
      finishCloseDrawer();
      return;
    }

    drawer.classList.add("is-animating");
    runTransition(applyClose);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      panel?.removeEventListener("transitionend", onEnd);
      finishCloseDrawer();
    };

    const onEnd = (e) => {
      if (e.target !== panel || e.propertyName !== "transform") return;
      finish();
    };

    panel?.addEventListener("transitionend", onEnd);
    closeTimer = window.setTimeout(finish, 420);
  };

  const openDrawer = (key, trigger) => {
    const data = services[key];
    if (!data) return;

    if (drawerClosing) {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawerClosing = false;
      drawer.classList.remove("is-animating");
      fillDrawer(data);
      drawerFocus = trigger || drawerFocus;
      drawer.classList.add("is-visible", "is-open");
      drawer.setAttribute("aria-hidden", "false");
      closeBtn?.classList.add("is-in");
      panel?.focus({ preventScroll: true });
      syncInert();
      return;
    }

    if (isDrawerOpen()) {
      fillDrawer(data);
      drawerFocus = trigger || drawerFocus;
      return;
    }

    if (isDrawerVisible()) return;

    if (isMenuOpen()) closeMenu?.();

    drawerFocus = trigger || document.activeElement;
    fillDrawer(data);

    const reveal = () => {
      drawer.setAttribute("aria-hidden", "false");
      drawer.classList.add("is-visible");
      closeBtn?.classList.remove("is-in");
      lockScroll();
      syncInert();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawer.classList.add("is-open");
          panel?.focus({ preventScroll: true });

          if (closeBtnTimer) window.clearTimeout(closeBtnTimer);
          if (prefersReduced) {
            closeBtn?.classList.add("is-in");
          } else {
            closeBtnTimer = window.setTimeout(() => {
              closeBtn?.classList.add("is-in");
              closeBtnTimer = null;
            }, 260);
          }
        });
      });
    };

    runTransition(reveal);
  };

  document.querySelectorAll("[data-service]").forEach((trigger) => {
    trigger.addEventListener("click", () =>
      openDrawer(trigger.dataset.service, trigger)
    );
  });

  drawer.querySelectorAll("[data-service-close]").forEach((el) => {
    el.addEventListener("click", () => closeDrawer());
  });

  return {
    openDrawer,
    closeDrawer,
    isOpen: isDrawerOpen,
    isClosing: () => drawerClosing,
    panel,
  };
}
