/** Reduced-motion preference (live export). */

export const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
export let prefersReduced = motionQuery.matches;

export function initMotion() {
  const onChange = (event) => {
    prefersReduced = event.matches;
    document.documentElement.classList.toggle("reduce-motion", prefersReduced);
  };

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", onChange);
  } else if (typeof motionQuery.addListener === "function") {
    motionQuery.addListener(onChange);
  }

  document.documentElement.classList.toggle("reduce-motion", prefersReduced);
}
