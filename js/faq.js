/** FAQ accordion — one open at a time. */

export function initFaq() {
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    const panelId = btn.getAttribute("aria-controls");
    const faqPanel = panelId ? document.getElementById(panelId) : null;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-trigger").forEach((other) => {
        if (other === btn) return;
        const otherId = other.getAttribute("aria-controls");
        other.setAttribute("aria-expanded", "false");
        document.getElementById(otherId)?.classList.remove("is-open");
      });
      btn.setAttribute("aria-expanded", String(!expanded));
      faqPanel?.classList.toggle("is-open", !expanded);
    });
  });
}
