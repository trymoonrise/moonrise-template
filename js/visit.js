/** Visit accordion + map embed fallback. */

export function initVisit() {
  const visitDrops = Array.from(document.querySelectorAll(".visit-drop"));
  visitDrops.forEach((drop) => {
    const trigger = drop.querySelector(".visit-drop-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      if (drop.dataset.animating === "true") return;
      const willOpen = !drop.classList.contains("is-open");
      visitDrops.forEach((other) => {
        other.classList.remove("is-open");
        other
          .querySelector(".visit-drop-trigger")
          ?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        drop.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
      drop.dataset.animating = "true";
      window.setTimeout(() => {
        drop.dataset.animating = "false";
      }, 400);
    });
  });

  const mapFrame = document.getElementById("visit-map-frame");
  const mapFallback = document.getElementById("map-fallback");
  if (!mapFrame || !mapFallback) return;

  mapFrame.addEventListener("error", () => {
    mapFrame.hidden = true;
    mapFallback.hidden = false;
  });

  window.setTimeout(() => {
    try {
      if (!mapFrame.contentWindow) {
        mapFrame.hidden = true;
        mapFallback.hidden = false;
      }
    } catch {
      /* cross-origin access means the embed loaded */
    }
  }, 8000);
}
