/** Testimonial carousel — manual controls + idle autoplay. */

import { prefersReduced } from "./motion.js";

export function initCarousel() {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector("[data-carousel-track]");
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const dotsWrap = carousel.querySelector("[data-carousel-dots]");
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");
  let index = 0;
  let autoTimer = null;
  let resumeTimer = null;
  const AUTO_MS = 7000;
  const RESUME_MS = 8000;

  const goTo = (next) => {
    if (!track || !slides.length) return;
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap?.querySelectorAll(".review-carousel-dot").forEach((dot, i) => {
      dot.setAttribute("aria-selected", String(i === index));
    });
  };

  if (dotsWrap && slides.length) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-carousel-dot";
      dot.setAttribute("aria-label", `Go to review ${i + 1}`);
      dot.setAttribute("aria-selected", String(i === 0));
      dot.addEventListener("click", () => {
        goTo(i);
        pauseAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const startAuto = () => {
    if (prefersReduced || slides.length < 2 || document.hidden) return;
    stopAuto();
    autoTimer = setInterval(() => goTo(index + 1), AUTO_MS);
  };

  const pauseAuto = () => {
    stopAuto();
    if (resumeTimer) clearTimeout(resumeTimer);
    if (prefersReduced || document.hidden) return;
    resumeTimer = setTimeout(startAuto, RESUME_MS);
  };

  prevBtn?.addEventListener("click", () => {
    goTo(index - 1);
    pauseAuto();
  });
  nextBtn?.addEventListener("click", () => {
    goTo(index + 1);
    pauseAuto();
  });

  carousel.addEventListener("pointerenter", stopAuto);
  carousel.addEventListener("pointerleave", () => {
    if (resumeTimer) clearTimeout(resumeTimer);
    startAuto();
  });
  carousel.addEventListener("focusin", stopAuto);
  carousel.addEventListener("focusout", (e) => {
    if (!carousel.contains(e.relatedTarget)) {
      if (resumeTimer) clearTimeout(resumeTimer);
      startAuto();
    }
  });

  let touchX = null;
  carousel.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0]?.clientX ?? null;
      pauseAuto();
    },
    { passive: true }
  );
  carousel.addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      touchX = null;
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAuto();
      if (resumeTimer) clearTimeout(resumeTimer);
    } else {
      startAuto();
    }
  });

  window.addEventListener("resize", () => goTo(index), { passive: true });

  goTo(0);
  startAuto();
}
