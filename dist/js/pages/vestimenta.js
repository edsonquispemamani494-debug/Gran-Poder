import { initMobileMenu } from "../navigation.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const track = document.querySelector("[data-gallery-track]");
const viewport = document.querySelector("[data-gallery-viewport]");
const status = document.querySelector("[data-gallery-status]");
const dots = document.querySelector("[data-gallery-dots]");
const previousGallery = document.querySelector("[data-gallery-prev]");
const nextGallery = document.querySelector("[data-gallery-next]");
const dialog = document.querySelector("[data-attire-viewer]");
const dialogContent = document.querySelector("[data-viewer-content]");
const closeViewer = document.querySelector("[data-viewer-close]");
const previousViewer = document.querySelector("[data-viewer-prev]");
const nextViewer = document.querySelector("[data-viewer-next]");
let items = [];
let galleryIndex = 0;
let viewerIndex = 0;
let returnFocus = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
const responsive480 = (source) => source.replace(/-960\.webp$/, "-480.webp");
const visualTypeLabel = (value) => ({ trajes: "Trajes", bordado: "Bordado", detalle: "Detalle artesanal", mascara: "Máscara", capa: "Capa", "mascara-y-traje": "Máscara y traje", traje: "Vestimenta" }[value] ?? "Registro visual");
const pending = "Pendiente de revisión especializada";

const createPicture = (item, sizes, loading = "lazy") => `
  <picture>
    <source srcset="${escapeHtml(responsive480(item.media.src960))} 480w, ${escapeHtml(item.media.src960)} 960w, ${escapeHtml(item.media.src1920)} ${item.media.src1920Width ?? 1920}w" sizes="${sizes}" type="image/webp">
    <img src="${escapeHtml(item.media.src960)}" width="${item.media.width}" height="${item.media.height}" alt="${escapeHtml(item.media.alt)}" loading="${loading}" decoding="async">
  </picture>`;

const createCard = (item, index) => `
  <article class="attire-card" data-gallery-card="${index}" data-motion="reveal">
    <figure class="attire-card__media" style="--media-position:${item.media.focalPoint}">
      ${createPicture(item, "(min-width:1200px) 21vw, (min-width:768px) 46vw, 82vw")}
      <figcaption class="attire-card__credit">${escapeHtml(item.media.author)} · ${escapeHtml(item.media.license)}</figcaption>
    </figure>
    <div class="attire-card__body">
      <div><span class="attire-card__type">${visualTypeLabel(item.visualType)}</span><h3>${escapeHtml(item.title)}</h3></div>
      <button class="attire-card__open" type="button" data-open-viewer="${index}" aria-label="Ampliar ${escapeHtml(item.title)}"><span aria-hidden="true">＋</span></button>
    </div>
  </article>`;

const renderViewer = () => {
  const item = items[viewerIndex];
  if (!item || !dialogContent) return;
  dialogContent.innerHTML = `
    <div class="attire-viewer__layout">
      <figure class="attire-viewer__media" style="--media-position:${item.media.focalPoint}">
        ${createPicture(item, "(min-width:768px) 62vw, 100vw", "eager")}
        <figcaption>Foto: ${escapeHtml(item.media.author)} · ${escapeHtml(item.media.license)}</figcaption>
      </figure>
      <div class="attire-viewer__content">
        <p class="eyebrow">${visualTypeLabel(item.visualType)} · ${viewerIndex + 1} de ${items.length}</p>
        <h2 id="attire-viewer-title">${escapeHtml(item.title)}</h2>
        <p class="attire-viewer__caption">${escapeHtml(item.caption)}</p>
        <p class="attire-viewer__status"><strong>Fotografía, autoría y licencia verificadas.</strong><br>La ficha evita atribuir materiales, técnicas o significados que la fuente fotográfica no documenta.</p>
        <dl class="attire-viewer__facts">
          <div><dt>Materiales</dt><dd>${item.materials ? escapeHtml(item.materials) : pending}</dd></div>
          <div><dt>Técnica específica</dt><dd>${item.techniques ? escapeHtml(item.techniques) : pending}</dd></div>
          <div><dt>Simbolismo</dt><dd>${item.symbolism ? escapeHtml(item.symbolism) : pending}</dd></div>
          <div><dt>Fotografía</dt><dd>${escapeHtml(item.media.author)}, ${escapeHtml(item.media.dateCreated)}</dd></div>
          <div><dt>Licencia</dt><dd>${escapeHtml(item.media.license)}</dd></div>
          <div><dt>Estado</dt><dd>Registro visual documentado</dd></div>
        </dl>
        <div class="attire-viewer__links">
          <a class="button button--secondary" href="${escapeHtml(item.media.sourceUrl)}" target="_blank" rel="noreferrer">Ver fuente fotográfica <span aria-hidden="true">↗</span></a>
          <a class="button button--outline" href="${escapeHtml(item.media.licenseUrl)}" target="_blank" rel="noreferrer">Consultar licencia <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>`;
};

const openViewer = (index, trigger) => {
  viewerIndex = index;
  returnFocus = trigger;
  renderViewer();
  dialog?.showModal();
  document.body.style.overflow = "hidden";
  closeViewer?.focus();
};

const moveViewer = (direction) => {
  viewerIndex = (viewerIndex + direction + items.length) % items.length;
  renderViewer();
};

const updateGalleryState = (index) => {
  galleryIndex = Math.max(0, Math.min(index, items.length - 1));
  if (status) status.textContent = `${galleryIndex + 1} de ${items.length} fotografías`;
  dots?.querySelectorAll("button").forEach((button, dotIndex) => {
    const active = dotIndex === galleryIndex;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  if (previousGallery) previousGallery.disabled = galleryIndex === 0;
  if (nextGallery) nextGallery.disabled = galleryIndex === items.length - 1;
};

const scrollToCard = (index) => {
  const card = track?.querySelector(`[data-gallery-card="${index}"]`);
  if (!card || !viewport) return;
  viewport.scrollTo({ left: card.offsetLeft, behavior: reducedMotion.matches ? "auto" : "smooth" });
  updateGalleryState(index);
};

const applyMotion = () => {
  const elements = [...document.querySelectorAll('[data-motion="reveal"]:not(.is-visible)')];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }), { rootMargin: "0px 0px -8%", threshold: .08 });
  elements.forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${Math.min(index * 55, 220)}ms`);
    observer.observe(element);
  });
};

const initHeroMotion = () => {
  if (reducedMotion.matches) return;
  const elements = [document.querySelector(".attire-hero__eyebrow"), document.querySelector(".attire-hero h1"), document.querySelector(".attire-hero__lead"), document.querySelector(".attire-hero__status"), document.querySelector(".attire-hero .button"), document.querySelector(".attire-hero__media")].filter(Boolean);
  elements.forEach((element, index) => { element.classList.add("attire-motion-hero"); element.style.setProperty("--motion-delay", `${70 + index * 85}ms`); });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
};

const initTopicNavigation = () => {
  const links = [...document.querySelectorAll("[data-topic-link]")];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${visible.target.id}`));
  }, { rootMargin: "-25% 0px -55%", threshold: [0, .2, .5] });
  sections.forEach((section) => observer.observe(section));
  window.addEventListener("scroll", () => {
    if (window.scrollY > window.innerHeight * .35) return;
    links.forEach((link, index) => link.classList.toggle("is-active", index === 0));
  }, { passive: true });
};

async function loadGallery() {
  try {
    const response = await fetch("../data/vestimenta.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    items = data.items ?? [];
    track.innerHTML = items.map(createCard).join("");
    track.setAttribute("aria-busy", "false");
    dots.innerHTML = items.map((item, index) => `<button type="button" data-gallery-dot="${index}" aria-label="Ir a ${escapeHtml(item.title)}"></button>`).join("");
    updateGalleryState(0);
    applyMotion();
  } catch (error) {
    track?.setAttribute("aria-busy", "false");
    if (status) status.textContent = "No fue posible cargar la galería.";
    if (track) {
      track.innerHTML = '<div class="attire-gallery__error" role="status"><strong>Datos temporalmente no disponibles</strong><p>No fue posible cargar el archivo documental de la galería. Inténtalo nuevamente desde un servidor local.</p></div>';
    }
    previousGallery?.setAttribute("disabled", "");
    nextGallery?.setAttribute("disabled", "");
    console.error("No se pudo cargar Vestimenta y Bordado", error);
  }
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
initTopicNavigation();
applyMotion();
loadGallery();

previousGallery?.addEventListener("click", () => scrollToCard(galleryIndex - 1));
nextGallery?.addEventListener("click", () => scrollToCard(galleryIndex + 1));
dots?.addEventListener("click", (event) => { const dot = event.target.closest("[data-gallery-dot]"); if (dot) scrollToCard(Number(dot.dataset.galleryDot)); });
viewport?.addEventListener("scrollend", () => {
  const cards = [...track.querySelectorAll("[data-gallery-card]")];
  const closest = cards.reduce((best, card) => Math.abs(card.offsetLeft - viewport.scrollLeft) < Math.abs(best.offsetLeft - viewport.scrollLeft) ? card : best, cards[0]);
  if (closest) updateGalleryState(Number(closest.dataset.galleryCard));
});
viewport?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") { event.preventDefault(); scrollToCard(galleryIndex + 1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); scrollToCard(galleryIndex - 1); }
});
track?.addEventListener("click", (event) => { const trigger = event.target.closest("[data-open-viewer]"); if (trigger) openViewer(Number(trigger.dataset.openViewer), trigger); });
previousViewer?.addEventListener("click", () => moveViewer(-1));
nextViewer?.addEventListener("click", () => moveViewer(1));
closeViewer?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") { event.preventDefault(); moveViewer(1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); moveViewer(-1); }
});
dialog?.addEventListener("close", () => { document.body.style.removeProperty("overflow"); if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus(); });
document.querySelector("[data-focus-gallery]")?.addEventListener("click", () => { document.querySelector("#galeria")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }); window.setTimeout(() => viewport?.focus(), reducedMotion.matches ? 0 : 480); });
