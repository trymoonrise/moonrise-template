/** Below-fold opacity reveal. */

import { prefersReduced } from "./motion.js";

export function initReveal() {
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".testimonials-split, .visit-layout, .gallery-grid, #faq"
  );
  targets.forEach((el) => el.classList.add("reveal-ready"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => io.observe(el));
}
