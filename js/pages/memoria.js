import { initMobileMenu } from "../navigation.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const grid = document.querySelector("[data-memory-grid]");
const searchInput = document.querySelector("[data-memory-search]");
const yearFilters = document.querySelector("[data-year-filters]");
const resultsStatus = document.querySelector("[data-results-status]");
const clearFilters = document.querySelector("[data-clear-filters]");
const emptyState = document.querySelector("[data-memory-empty]");
const emptyReset = document.querySelector("[data-empty-reset]");
const dialog = document.querySelector("[data-memory-viewer]");
const dialogContent = document.querySelector("[data-viewer-content]");
const closeViewer = document.querySelector("[data-viewer-close]");
const previousViewer = document.querySelector("[data-viewer-prev]");
const nextViewer = document.querySelector("[data-viewer-next]");
const loadMore = document.querySelector("[data-memory-more]");
const comparison = document.querySelector("[data-memory-comparison]");

let photos = [];
let filteredPhotos = [];
let comparisonPhotos = [];
let viewerPhotos = [];
let selectedYear = "all";
let query = "";
let viewerIndex = 0;
let returnFocus = null;
let visibleCount = 6;

const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
const normalize = (value = "") => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
const responsive480 = (source) => source.replace(/-960\.webp$/, "-480.webp");
const createPicture = (photo, sizes, loading = "lazy") => `<picture><source srcset="${escapeHtml(responsive480(photo.media.src960))} 480w, ${escapeHtml(photo.media.src960)} 960w, ${escapeHtml(photo.media.src1920)} ${photo.media.src1920Width ?? 1920}w" sizes="${sizes}" type="image/webp"><img src="${escapeHtml(photo.media.src960)}" width="${photo.media.width}" height="${photo.media.height}" alt="${escapeHtml(photo.media.alt)}" loading="${loading}" decoding="async"></picture>`;

const createCard = (photo, index) => `
  <article class="memory-card" data-motion="reveal">
    <figure class="memory-card__media" style="--media-position:${escapeHtml(photo.media.focalPoint)}">
      ${createPicture(photo, "(min-width:1200px) 28vw, (min-width:768px) 46vw, 92vw")}
      <span class="memory-card__year">${photo.year}</span>
      <figcaption class="memory-card__credit">${escapeHtml(photo.author)} · ${escapeHtml(photo.license)}</figcaption>
    </figure>
    <div class="memory-card__body"><div><h3>${escapeHtml(photo.title)}</h3><p class="memory-card__author">${escapeHtml(photo.author)} · ${photo.year}</p></div><button class="memory-card__open" type="button" data-open-viewer="${index}" aria-label="Ampliar ${escapeHtml(photo.title)}"><span aria-hidden="true">＋</span></button></div>
  </article>`;

const applyMotion = () => {
  const elements = [...document.querySelectorAll('[data-motion="reveal"]:not(.is-visible)')];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) { elements.forEach((element) => element.classList.add("is-visible")); return; }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (!entry.isIntersecting) return; entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }), { rootMargin: "0px 0px -8%", threshold: .08 });
  elements.forEach((element, index) => { element.style.setProperty("--motion-delay", `${Math.min((index % 6) * 55, 220)}ms`); observer.observe(element); });
};

const renderFilters = () => {
  const years = [...new Set(photos.map((photo) => photo.year))].sort((a, b) => a - b);
  yearFilters.innerHTML = [{ value: "all", label: "Todos" }, ...years.map((year) => ({ value: String(year), label: String(year) }))].map(({ value, label }) => `<button class="memory-year${value === selectedYear ? " is-active" : ""}" type="button" data-year="${value}" aria-pressed="${value === selectedYear}">${label}</button>`).join("");
};

const renderArchive = () => {
  const normalizedQuery = normalize(query.trim());
  filteredPhotos = photos.filter((photo) => {
    const matchesYear = selectedYear === "all" || String(photo.year) === selectedYear;
    const searchable = normalize([photo.title, photo.author, photo.year, photo.caption].join(" "));
    return matchesYear && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  grid.innerHTML = visiblePhotos.map(createCard).join("");
  grid.setAttribute("aria-busy", "false");
  grid.hidden = filteredPhotos.length === 0;
  emptyState.hidden = filteredPhotos.length !== 0;
  const qualifier = selectedYear === "all" ? "en el archivo" : `del año ${selectedYear}`;
  resultsStatus.textContent = filteredPhotos.length > visiblePhotos.length ? `Mostrando ${visiblePhotos.length} de ${filteredPhotos.length} fotografías ${qualifier}` : `${filteredPhotos.length} ${filteredPhotos.length === 1 ? "fotografía" : "fotografías"} ${qualifier}`;
  if (loadMore) loadMore.hidden = visiblePhotos.length >= filteredPhotos.length;
  clearFilters.hidden = selectedYear === "all" && !query.trim();
  applyMotion();
};

const resetFilters = ({ focusSearch = false } = {}) => {
  selectedYear = "all";
  query = "";
  visibleCount = 6;
  if (searchInput) searchInput.value = "";
  renderFilters();
  renderArchive();
  if (focusSearch) searchInput?.focus();
};

const renderComparison = (photoIds) => {
  if (!comparison) return;
  comparisonPhotos = photoIds.map((id) => photos.find((photo) => photo.id === id)).filter(Boolean);
  comparison.innerHTML = comparisonPhotos.map((photo, index) => `
    <figure class="memory-comparison__figure">
      <button type="button" data-comparison-viewer="${index}" aria-label="Ampliar ${escapeHtml(photo.title)} de ${photo.year}">
        ${createPicture(photo, "(min-width:768px) 48vw, 92vw")}
      </button>
      <figcaption>
        <strong>${photo.year} · ${escapeHtml(photo.title)}</strong>
        <span>${escapeHtml(photo.author)} · ${escapeHtml(photo.license)}</span>
      </figcaption>
    </figure>`).join("");
  comparison.setAttribute("aria-busy", "false");
};

const renderViewer = () => {
  const photo = viewerPhotos[viewerIndex];
  if (!photo || !dialogContent) return;
  dialogContent.innerHTML = `<div class="memory-viewer__layout"><figure class="memory-viewer__media">${createPicture(photo, "(min-width:768px) 58vw, 100vw", "eager")}<figcaption>${escapeHtml(photo.credit)}</figcaption></figure><div class="memory-viewer__content"><p class="eyebrow">Registro ${viewerIndex + 1} de ${viewerPhotos.length} · ${photo.year}</p><h2 id="memory-viewer-title">${escapeHtml(photo.title)}</h2><p class="memory-viewer__caption">${escapeHtml(photo.caption)}</p><dl class="memory-viewer__facts"><div><dt>Autoría</dt><dd>${escapeHtml(photo.author)}</dd></div><div><dt>Fecha documentada</dt><dd>${escapeHtml(photo.dateCreated)}</dd></div><div><dt>Fuente</dt><dd>${escapeHtml(photo.source)}</dd></div><div><dt>Licencia</dt><dd>${escapeHtml(photo.license)}</dd></div><div><dt>Estado</dt><dd>Autoría y licencia verificadas; consentimiento de personas retratadas no documentado</dd></div></dl><div class="memory-viewer__links"><a class="button button--secondary" href="${escapeHtml(photo.sourceUrl)}" target="_blank" rel="noreferrer">Fuente original <span aria-hidden="true">↗</span></a><a class="button button--outline" href="${escapeHtml(photo.licenseUrl)}" target="_blank" rel="noreferrer">Consultar licencia <span aria-hidden="true">↗</span></a></div></div></div>`;
  previousViewer.disabled = viewerPhotos.length < 2;
  nextViewer.disabled = viewerPhotos.length < 2;
};

const openViewer = (index, trigger, collection = filteredPhotos) => {
  viewerPhotos = collection;
  viewerIndex = index;
  returnFocus = trigger;
  renderViewer();
  dialog.showModal();
  document.body.style.overflow = "hidden";
  closeViewer.focus();
};

const moveViewer = (direction) => {
  if (viewerPhotos.length < 2) return;
  viewerIndex = (viewerIndex + direction + viewerPhotos.length) % viewerPhotos.length;
  renderViewer();
};

const initHeroMotion = () => {
  if (reducedMotion.matches) return;
  const items = [document.querySelector(".memory-hero__eyebrow"), document.querySelector(".memory-hero h1"), document.querySelector(".memory-hero__lead"), document.querySelector(".memory-hero__summary"), document.querySelector(".memory-hero .button")].filter(Boolean);
  items.forEach((element, index) => { element.classList.add("memory-motion-hero"); element.style.setProperty("--motion-delay", `${80 + index * 90}ms`); });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
};

const initTopicNavigation = () => {
  const links = [...document.querySelectorAll("[data-topic-link]")];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (!visible) return; links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${visible.target.id}`)); }, { rootMargin: "-24% 0px -55%", threshold: [0, .2, .5] });
  sections.forEach((section) => observer.observe(section));
};

async function loadArchive() {
  try {
    const response = await fetch("../data/memoria.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    photos = data.archive?.photos ?? [];
    const requested = new URLSearchParams(location.search).get("foto");
    const photoIndex = photos.findIndex(photo => photo.id === requested);
    visibleCount = Math.max(visibleCount, photoIndex + 1);
    renderFilters();
    renderArchive();
    renderComparison(data.comparisons?.items?.[0]?.photoIds ?? []);
    if (photoIndex >= 0) grid.querySelector(`[data-open-viewer="${photoIndex}"]`)?.scrollIntoView({block:"center"});
  } catch (error) {
    grid.setAttribute("aria-busy", "false");
    grid.hidden = true;
    emptyState.hidden = false;
    resultsStatus.textContent = "No fue posible cargar el archivo fotográfico.";
    comparison?.setAttribute("aria-busy", "false");
    console.error("No se pudo cargar Memoria", error);
  }
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
initTopicNavigation();
applyMotion();
loadArchive();

searchInput?.addEventListener("input", () => { query = searchInput.value; visibleCount = 6; renderArchive(); });
yearFilters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-year]");
  if (!button) return;
  const restoreKeyboardFocus = document.activeElement === button;
  selectedYear = button.dataset.year;
  visibleCount = 6;
  renderFilters();
  renderArchive();
  if (restoreKeyboardFocus) yearFilters.querySelector('[aria-pressed="true"]')?.focus();
});
loadMore?.addEventListener("click", () => {
  const firstNewIndex = visibleCount;
  visibleCount += 6;
  renderArchive();
  grid.querySelector(`[data-open-viewer="${firstNewIndex}"]`)?.focus();
});
clearFilters?.addEventListener("click", () => resetFilters({ focusSearch: true }));
emptyReset?.addEventListener("click", () => resetFilters({ focusSearch: true }));
grid?.addEventListener("click", (event) => { const trigger = event.target.closest("[data-open-viewer]"); if (trigger) openViewer(Number(trigger.dataset.openViewer), trigger); });
comparison?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-comparison-viewer]");
  if (trigger) openViewer(Number(trigger.dataset.comparisonViewer), trigger, comparisonPhotos);
});
previousViewer?.addEventListener("click", () => moveViewer(-1));
nextViewer?.addEventListener("click", () => moveViewer(1));
closeViewer?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener("keydown", (event) => { if (event.key === "ArrowRight") { event.preventDefault(); moveViewer(1); } if (event.key === "ArrowLeft") { event.preventDefault(); moveViewer(-1); } });
dialog?.addEventListener("close", () => { document.body.style.removeProperty("overflow"); if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus(); });
document.querySelector("[data-focus-search]")?.addEventListener("click", () => { document.querySelector("#archivo")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }); window.setTimeout(() => searchInput?.focus(), reducedMotion.matches ? 0 : 480); });
