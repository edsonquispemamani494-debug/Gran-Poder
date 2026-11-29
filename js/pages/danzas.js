import { initMobileMenu } from "../navigation.js";
import { photoSrcset, withDocumentedPhotos } from "../dance-photos.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const grid = document.querySelector("[data-dance-grid]");
const emptyState = document.querySelector("[data-dance-empty]");
const count = document.querySelector("[data-results-count]");
const search = document.querySelector("[data-dance-search]");
const year = document.querySelector("[data-dance-year]");
const filters = document.querySelector("[data-dance-filters]");
const dialog = document.querySelector("[data-dance-dialog]");
const dialogContent = document.querySelector("[data-dialog-content]");
const closeDialogButton = document.querySelector("[data-dialog-close]");
let dances = [];
let sourceRecords = new Map();
let returnFocus = null;

const normalize = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLocaleLowerCase("es-BO")
  .trim();
const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
const fieldValue = (value) => value ? escapeHtml(value) : "Pendiente de fuente especializada";
const sourceLinks = (dance) => (dance.sources ?? []).map((id) => sourceRecords.get(id)).filter(Boolean).map((source) => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.institution)} <span aria-hidden="true">↗</span></a></li>`).join("");

const createPicture = (dance, sizes) => `
  <picture>
    <source srcset="${escapeHtml(photoSrcset(dance.media))}" sizes="${sizes}" type="image/webp">
    <img src="${dance.media.src960}" width="${dance.media.width}" height="${dance.media.height}" alt="${dance.media.alt}" loading="lazy" decoding="async">
  </picture>`;

const createCard = (dance) => `
  <article class="dance-card" id="danza-${dance.id}" data-dance-id="${dance.id}" data-motion="reveal">
    <figure class="dance-card__media" style="--media-position: ${dance.media.focalPoint};">
      <button class="dance-card__preview" type="button" data-open-dance="${dance.id}" aria-haspopup="dialog" aria-label="Ver fotografía y ficha de ${escapeHtml(dance.name)}">
        ${createPicture(dance, "(min-width: 1200px) 28vw, (min-width: 768px) 45vw, 100vw")}
        <span aria-hidden="true">↗</span>
      </button>
      <figcaption class="dance-card__credit">${dance.media.author} · ${dance.media.license}</figcaption>
    </figure>
    <div class="dance-card__body">
      <div class="dance-card__meta"><span>Foto ${dance.media.year}</span><span>${dance.media.contextual ? "Foto de referencia" : "Licencia verificada"}</span></div>
      <h3>${escapeHtml(dance.name)}</h3>
      <p>${escapeHtml(dance.summary ?? "Descripción cultural pendiente de fuentes verificadas.")}</p>
      <button class="button button--outline dance-card__action" type="button" data-open-dance="${dance.id}" aria-haspopup="dialog">Ver ficha <span aria-hidden="true">→</span></button>
    </div>
  </article>`;

const openDance = (dance, trigger) => {
  if (!dialog || !dialogContent) return;
  returnFocus = trigger;
  dialogContent.innerHTML = `
    <div class="dance-dialog__layout">
      <figure class="dance-dialog__media">
        ${createPicture(dance, "(min-width: 768px) 45vw, 100vw")}
        <figcaption>${dance.media.caption ? `${escapeHtml(dance.media.caption)} · ` : ""}Foto: ${dance.media.author} · ${dance.media.license}</figcaption>
      </figure>
      <div class="dance-dialog__content">
        <p class="eyebrow">Ficha documental</p>
        <h2 id="dance-dialog-title">${escapeHtml(dance.name)}</h2>
        <p class="dance-dialog__status"><strong>Documentación parcial verificada.</strong><br>${escapeHtml(dance.summary ?? "La ficha conserva como pendientes los campos que no cuentan con respaldo suficiente.")}</p>
        <dl class="dance-dialog__facts">
          <div><dt>Historia u origen</dt><dd>${fieldValue(dance.history)}</dd></div>
          <div><dt>Características</dt><dd>${fieldValue(dance.characteristics)}</dd></div>
          <div><dt>Personajes</dt><dd>${fieldValue(dance.characters)}</dd></div>
          <div><dt>Vestimenta</dt><dd>${fieldValue(dance.clothing)}</dd></div>
          <div><dt>Significado cultural</dt><dd>${fieldValue(dance.culturalSignificance)}</dd></div>
          <div><dt>Participación en Gran Poder</dt><dd>${fieldValue(dance.granPoderParticipation)}</dd></div>
          <div><dt>Fotografía</dt><dd>${dance.media.author}, ${dance.media.year}</dd></div>
          <div><dt>Licencia</dt><dd>${dance.media.license}</dd></div>
        </dl>
        ${sourceLinks(dance) ? `<div class="dance-dialog__sources"><h3>Fuentes documentales</h3><ul>${sourceLinks(dance)}</ul></div>` : ""}
        <div class="dance-dialog__links">
          <a class="button button--secondary" href="${dance.media.sourceUrl}" target="_blank" rel="noreferrer">Ver fuente fotográfica <span aria-hidden="true">↗</span></a>
          <a class="button button--outline" href="${dance.media.licenseUrl}" target="_blank" rel="noreferrer">Consultar licencia <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = "hidden";
  closeDialogButton?.focus();
};

const applyMotion = () => {
  const revealItems = [...document.querySelectorAll('[data-motion="reveal"]:not(.is-visible)')];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.1 });
  revealItems.forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${Math.min(index * 65, 260)}ms`);
    observer.observe(element);
  });
};

const render = () => {
  if (!grid || !search || !year) return;
  const query = normalize(search.value);
  const selectedYear = year.value;
  const results = dances.filter((dance) => {
    const matchesName = !query || [dance.name, ...(dance.aliases ?? [])].some(name => normalize(name).includes(query));
    const matchesYear = selectedYear === "all" || String(dance.media.year) === selectedYear;
    return matchesName && matchesYear;
  });

  grid.innerHTML = results.map(createCard).join("");
  grid.setAttribute("aria-busy", "false");
  emptyState.hidden = results.length > 0;
  if (count) count.textContent = `${results.length} ${results.length === 1 ? "danza visible" : "danzas visibles"} de ${dances.length}`;
  applyMotion();
};

const initHeroMotion = () => {
  if (reducedMotion.matches) return;
  const elements = [
    document.querySelector(".dances-hero__eyebrow"),
    document.querySelector(".dances-hero h1"),
    document.querySelector(".dances-hero__lead"),
    document.querySelector(".dances-hero__status"),
    document.querySelector(".dances-hero .button"),
    document.querySelector(".dances-hero__media")
  ].filter(Boolean);
  elements.forEach((element, index) => {
    element.classList.add("dance-motion-hero");
    element.style.setProperty("--motion-delay", `${70 + (index * 85)}ms`);
  });
  document.documentElement.classList.add("motion-enabled");
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
};

async function loadDances() {
  try {
    const response = await fetch("../data/danzas.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    dances = [...(data.items ?? []), ...withDocumentedPhotos(data)];
    sourceRecords = new Map([...(data.sources ?? []), ...(data.inventorySources ?? [])].map((source) => [source.id, source]));
    const availableYears = [...new Set(dances.map(dance => dance.media.year))].sort((a, b) => b - a);
    year.replaceChildren(new Option("Todos los años", "all"), ...availableYears.map(value => new Option(value, value)));
    render();
    const destination = dances.find(dance => location.hash === `#danza-${dance.id}`);
    if (destination) document.getElementById(`danza-${destination.id}`)?.scrollIntoView({block:"center"});
  } catch (error) {
    grid?.setAttribute("aria-busy", "false");
    if (count) count.textContent = "No fue posible cargar las fichas.";
    if (emptyState) {
      emptyState.hidden = false;
      emptyState.querySelector("h3").textContent = "Datos temporalmente no disponibles";
      emptyState.querySelector("p").textContent = "Abre esta página mediante un servidor local para cargar data/danzas.json.";
    }
    console.error("No se pudieron cargar las danzas", error);
  }
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
applyMotion();
loadDances();

search?.addEventListener("input", render);
year?.addEventListener("change", render);
filters?.addEventListener("reset", () => window.setTimeout(render, 0));
document.querySelector("[data-focus-search]")?.addEventListener("click", () => {
  document.querySelector("#explorar")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
  window.setTimeout(() => search?.focus(), reducedMotion.matches ? 0 : 480);
});
grid?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-dance]");
  if (!trigger) return;
  const dance = dances.find((item) => item.id === trigger.dataset.openDance);
  if (dance) openDance(dance, trigger);
});
closeDialogButton?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => {
  document.body.style.removeProperty("overflow");
  if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus();
});
