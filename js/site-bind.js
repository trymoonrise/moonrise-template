/**
 * Apply js/site-data.js into marked DOM hooks (data-ms-field / data-ms-list).
 * Safe to run on a filled page: empty lists hide their sections when appropriate.
 */

import { siteData } from "./site-data.js";

function text(el, value) {
  if (!el) return;
  el.textContent = value == null ? "" : String(value);
}

function attr(el, name, value) {
  if (!el) return;
  if (value == null || value === "") el.removeAttribute(name);
  else el.setAttribute(name, String(value));
}

function phoneHref(tel, phone) {
  const digits = String(tel || "").replace(/\D/g, "") || String(phone || "").replace(/\D/g, "");
  return digits ? "tel:+" + digits.replace(/^\+/, "") : "#visit";
}

function mapsEmbed(address, mapsUrl, existing) {
  if (existing) return existing;
  const q = String(address || mapsUrl || "").trim();
  if (!q) return "";
  // Prefer street address; never encode a full Maps URL as q when address exists.
  if (/^https?:\/\//i.test(q) && String(address || "").trim()) {
    return (
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(String(address).trim()) +
      "&z=16&output=embed"
    );
  }
  return "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=16&output=embed";
}

function setField(root, key, value) {
  root.querySelectorAll('[data-ms-field="' + key + '"]').forEach((el) => {
    const as = el.getAttribute("data-ms-as") || "text";
    if (as === "html") el.innerHTML = value == null ? "" : String(value);
    else if (as === "href") attr(el, "href", value);
    else if (as === "src") attr(el, "src", value);
    else if (as === "alt") attr(el, "alt", value);
    else if (as === "content") attr(el, "content", value);
    else text(el, value);
  });
}

const REVIEW_AVATAR_COUNT = 8;
const STAR_PATH =
  "M12 2.4l2.72 5.52 6.08.88-4.4 4.28 1.04 6.08L12 16.36l-5.44 2.8 1.04-6.08-4.4-4.28 6.08-.88L12 2.4z";

function avatarSrcForAuthor(author, index) {
  const seed = `${String(author || "customer").trim().toLowerCase()}|${index}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const n = (hash % REVIEW_AVATAR_COUNT) + 1;
  return `assets/avatars/avatar-${n}.svg`;
}

function starsMarkup(rating) {
  const n = Number(rating);
  if (!Number.isFinite(n) || n <= 0) return "";
  const filled = Math.max(1, Math.min(5, Math.round(n)));
  let html = "";
  for (let i = 1; i <= 5; i += 1) {
    const on = i <= filled ? " is-filled" : "";
    html +=
      `<svg class="star${on}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">` +
      `<path d="${STAR_PATH}"/></svg>`;
  }
  return html;
}

function renderHours(root, hours) {
  const host = root.querySelector('[data-ms-list="hours"]');
  if (!host) return;
  host.replaceChildren();
  (hours || []).forEach((row) => {
    const li = document.createElement("li");
    const day = document.createElement("span");
    const time = document.createElement("span");
    // Accept enricher shape { day, time } and template shape { days, hours }.
    day.textContent = row.days || row.day || row.label || "";
    time.textContent = row.hours || row.time || row.value || "";
    li.append(day, time);
    host.appendChild(li);
  });
  const wrap = host.closest("[data-ms-hours-wrap]") || host;
  if (wrap) wrap.hidden = !(hours && hours.length);
}

function illustrationFamily(category) {
  const c = String(category || "").toLowerCase();
  if (/electric|wiring|volt|lighting|panel/.test(c)) return "electrical";
  if (/barber|hair|salon|beauty|spa|nail|wax|groom/.test(c)) return "barber";
  if (/baker|pastry|bread|cake|cafe|coffee|restaurant|food|pizza|grill|deli|cater/.test(c))
    return "bakery";
  if (/plumb|drain|pipe|sewer|faucet/.test(c)) return "plumbing";
  if (/auto|car\b|mechanic|tire|detail|oil change|vehicle/.test(c)) return "auto";
  if (/clean|janitor|maid|pressure wash|housekeep/.test(c)) return "cleaning";
  if (/gym|fitness|yoga|trainer|crossfit|pilates/.test(c)) return "fitness";
  if (/law|attorney|legal|account|tax|insurance|real estate|dentist|doctor|clinic|vet|consult/.test(c))
    return "professional";
  return "general";
}

function illustrationSrc(category, index) {
  const family = illustrationFamily(category);
  const slot = (Number(index) % 3) + 1;
  return `assets/illustrations/${family}-${slot}.svg`;
}

function servicePreviewHtml(category, index) {
  const src = illustrationSrc(category, index);
  return (
    '<span class="browse-preview" aria-hidden="true">' +
    '<span class="browse-preview-stage">' +
    `<img src="${src}" alt="" width="240" height="180" loading="lazy" decoding="async" />` +
    "</span></span>"
  );
}

function renderServices(root, services, category) {
  const grid = root.querySelector('[data-ms-list="services"]');
  const catalog = root.querySelector('[data-ms-list="service-catalog"]');
  const footer = root.querySelector('[data-ms-list="footer-services"]');
  const section = root.querySelector("#services");
  if (section) section.setAttribute("data-browse-family", illustrationFamily(category));
  if (grid) {
    grid.replaceChildren();
    (services || []).forEach((svc, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "browse-item";
      btn.setAttribute("data-service", svc.id);
      btn.setAttribute("aria-haspopup", "dialog");
      const title = svc.label || svc.title || "Service";
      const blurb = svc.copy || "";
      const num = String(index + 1).padStart(2, "0");
      btn.innerHTML =
        servicePreviewHtml(category, index) +
        '<span class="browse-copy">' +
        `<span class="browse-index">${num}</span>` +
        '<span class="browse-title"></span>' +
        '<span class="browse-blurb"></span>' +
        "</span>";
      btn.querySelector(".browse-title").textContent = title;
      btn.querySelector(".browse-blurb").textContent = blurb;
      grid.appendChild(btn);
    });
  }
  if (catalog) {
    catalog.replaceChildren();
    const h3 = document.createElement("h3");
    h3.textContent = "Service details";
    catalog.appendChild(h3);
    (services || []).forEach((svc) => {
      const article = document.createElement("article");
      const h4 = document.createElement("h4");
      h4.textContent = svc.title || svc.label || "Service";
      const p = document.createElement("p");
      p.textContent = svc.copy || "";
      const ul = document.createElement("ul");
      (svc.points || []).forEach((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        ul.appendChild(li);
      });
      article.append(h4, p, ul);
      catalog.appendChild(article);
    });
  }
  if (footer) {
    footer.replaceChildren();
    (services || []).forEach((svc) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#services";
      a.textContent = svc.label || svc.title || "Service";
      li.appendChild(a);
      footer.appendChild(li);
    });
  }
}

function renderGallery(root, gallery) {
  const host = root.querySelector('[data-ms-list="gallery"]');
  if (!host) return;
  host.replaceChildren();
  (gallery || []).forEach((item) => {
    const fig = document.createElement("figure");
    fig.className = "gallery-item" + (item.wide ? " gallery-item-wide" : "");
    const img = document.createElement("img");
    img.src = item.src || "";
    img.alt = item.alt || "";
    img.width = item.wide ? 1000 : 600;
    img.height = item.wide ? 664 : 600;
    img.loading = "lazy";
    img.decoding = "async";
    fig.appendChild(img);
    host.appendChild(fig);
  });
  const section = host.closest("section");
  if (section) section.hidden = !(gallery && gallery.length);
}

function renderReviews(root, reviews) {
  const track = root.querySelector('[data-ms-list="reviews"]');
  const section = root.querySelector("#reviews");
  const carousel = section ? section.querySelector(".review-carousel") : null;
  const items = reviews?.items || [];
  const mapsUrl = reviews?.mapsUrl || "";
  if (track) {
    track.replaceChildren();
    items.forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "review-slide";
      article.setAttribute("data-carousel-slide", "");
      const quote = document.createElement("p");
      quote.className = "review-quote";
      quote.textContent = item.quote || item.text || "";
      const footer = document.createElement("footer");
      footer.className = "review-author";
      const avatar = document.createElement("span");
      avatar.className = "review-slide-avatar";
      avatar.setAttribute("aria-hidden", "true");
      const avatarImg = document.createElement("img");
      avatarImg.src = avatarSrcForAuthor(item.author, index);
      avatarImg.alt = "";
      avatarImg.width = 44;
      avatarImg.height = 44;
      avatarImg.loading = "lazy";
      avatarImg.decoding = "async";
      avatar.appendChild(avatarImg);
      const meta = document.createElement("span");
      meta.className = "review-author-meta";
      const name = document.createElement("span");
      name.className = "review-author-name";
      name.textContent = item.author || "Customer";
      const stars = document.createElement("span");
      stars.className = "stars";
      stars.setAttribute("aria-hidden", "true");
      const ratingStars = starsMarkup(item.rating);
      if (ratingStars) stars.innerHTML = ratingStars;
      else stars.hidden = true;
      meta.append(name, stars);
      footer.append(avatar, meta);
      article.append(quote, footer);
      track.appendChild(article);
    });
  }
  if (carousel) carousel.hidden = items.length === 0;
  // Keep heading + Maps CTA when mapsUrl / CTA label exists, even with empty items.
  if (section) {
    const keep =
      items.length > 0 ||
      Boolean(mapsUrl) ||
      Boolean(reviews?.mapsCtaLabel) ||
      Boolean(reviews?.lead) ||
      Boolean(reviews?.heading);
    section.hidden = !keep;
  }
}

function renderFaq(root, faq) {
  const host = root.querySelector('[data-ms-list="faq"]');
  if (!host) return;
  host.replaceChildren();
  (faq || []).forEach((item, i) => {
    const idx = i + 1;
    const wrap = document.createElement("div");
    wrap.className = "faq-item";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "faq-trigger";
    btn.id = "faq-btn-" + idx;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "faq-panel-" + idx);
    const q = document.createElement("span");
    q.className = "faq-q";
    q.textContent = item.question || "";
    const chevron = document.createElement("span");
    chevron.className = "faq-chevron";
    chevron.setAttribute("aria-hidden", "true");
    btn.append(q, chevron);
    const panel = document.createElement("div");
    panel.className = "faq-answer";
    panel.id = "faq-panel-" + idx;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", "faq-btn-" + idx);
    const inner = document.createElement("div");
    inner.className = "faq-answer-inner";
    const p = document.createElement("p");
    p.textContent = item.answer || "";
    inner.appendChild(p);
    panel.appendChild(inner);
    wrap.append(btn, panel);
    host.appendChild(wrap);
  });
}

export function bindSiteData(data = siteData) {
  const root = document;
  const brand = data.brand || {};
  const contact = data.contact || {};
  const hero = data.hero || {};
  const seo = data.seo || {};
  const reviews = data.reviews || {};
  const ctaHref = hero.ctaHref || phoneHref(contact.phoneTel, contact.phone);
  const embed = mapsEmbed(contact.address, contact.mapsUrl, contact.mapsEmbedUrl);

  setField(root, "brand.name", brand.name || "");
  setField(root, "brand.shortName", brand.shortName || brand.logoText || brand.name || "");
  setField(root, "brand.legalName", brand.legalName || brand.name || "");
  setField(root, "brand.logoText", brand.logoText || brand.shortName || brand.name || "");
  setField(root, "brand.category", brand.category || "");
  setField(root, "brand.description", brand.description || "");

  setField(root, "contact.phone", contact.phone || "");
  setField(root, "contact.email", contact.email || "");
  setField(root, "contact.address", contact.address || "");
  setField(root, "contact.mapsUrl", contact.mapsUrl || "");
  setField(root, "contact.website", contact.website || "");

  root.querySelectorAll('[data-ms-field="contact.phoneHref"]').forEach((el) => {
    attr(el, "href", phoneHref(contact.phoneTel, contact.phone));
  });
  root.querySelectorAll('[data-ms-field="contact.emailHref"]').forEach((el) => {
    attr(el, "href", contact.email ? "mailto:" + contact.email : "#");
  });
  root.querySelectorAll('[data-ms-field="contact.mapsHref"]').forEach((el) => {
    attr(el, "href", contact.mapsUrl || "#visit");
  });

  setField(root, "hero.headline", hero.headline || "");
  setField(root, "hero.ctaLabel", hero.ctaLabel || "Contact us");
  root.querySelectorAll('[data-ms-field="hero.ctaHref"]').forEach((el) => attr(el, "href", ctaHref));
  root.querySelectorAll("[data-ms-hero-image]").forEach((img) => {
    attr(img, "src", hero.image || "");
    if (hero.imageSrcset) attr(img, "srcset", hero.imageSrcset);
    else img.removeAttribute("srcset");
    attr(img, "alt", hero.imageAlt || brand.name || "Business");
  });

  setField(root, "visit.info", data.visitInfo || "");
  const tagline =
    data.footerTagline || brand.description || "A local business ready to welcome customers.";
  setField(root, "footer.tagline", tagline);
  const year = new Date().getFullYear();
  const copyrightName = brand.legalName || brand.name || "Your Business";
  setField(root, "footer.copyright", `© ${year} ${copyrightName}`);
  const place =
    (seo && seo.geoPlacename) ||
    String(contact.address || "")
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(-2)
      .join(", ");
  setField(root, "footer.place", place);
  setField(root, "services.heading", data.servicesHeading || "Our services");
  setField(root, "services.subtitle", data.servicesSubtitle || "");
  setField(root, "services.label", data.servicesLabel || "Common requests");
  setField(root, "reviews.heading", reviews.heading || "Reviews");
  setField(root, "reviews.lead", reviews.lead || "");
  setField(root, "reviews.mapsCtaLabel", reviews.mapsCtaLabel || "Open on Google Maps");

  const map = root.querySelector("#visit-map-frame");
  if (map) {
    if (embed) {
      attr(map, "src", embed);
    } else {
      attr(map, "src", "about:blank");
    }
    attr(map, "title", (brand.name || "Business") + " on Google Maps");
  }

  if (seo.title) document.title = seo.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && seo.description) attr(desc, "content", seo.description);
  const originMeta = document.querySelector('meta[name="site-origin"]');
  if (originMeta && seo.origin) attr(originMeta, "content", seo.origin);

  if (data.theme?.primary) {
    document.documentElement.style.setProperty("--color-primary", data.theme.primary);
  }
  if (data.theme?.hero) {
    document.documentElement.style.setProperty("--color-hero", data.theme.hero);
  }

  renderHours(root, data.hours || []);
  renderServices(root, data.services || [], brand.category || "");
  renderGallery(root, data.gallery || []);
  renderReviews(root, { ...reviews, mapsUrl: reviews.mapsUrl || contact.mapsUrl || "" });
  renderFaq(root, data.faq || []);
}

export default bindSiteData;
