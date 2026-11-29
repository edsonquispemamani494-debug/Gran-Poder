import { initMobileMenu } from "../navigation.js";
import { fraternityPhotoFor, loadDancePhotos, photoSrcset, photoThumbnail } from "../dance-photos.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const list = document.querySelector("[data-fraternity-list]");
const emptyState = document.querySelector("[data-fraternity-empty]");
const resultCount = document.querySelector("[data-results-count]");
const search = document.querySelector("[data-fraternity-search]");
const sort = document.querySelector("[data-fraternity-sort]");
const statusFilters = document.querySelector("[data-status-filters]");
const dialog = document.querySelector("[data-fraternity-dialog]");
const dialogContent = document.querySelector("[data-dialog-content]");
const closeDialogButton = document.querySelector("[data-dialog-close]");
const inventorySearch = document.querySelector("[data-inventory-search]");
const inventoryList = document.querySelector("[data-inventory-list]");
const inventoryStatus = document.querySelector("[data-inventory-status]");
let records = [];
let inventoryRecords = [];
let programs = [];
let profiles = [];
let sources = new Map();
let activeStatus = "all";
let returnFocus = null;
let directoryData;
let dancePhotos = new Map();

const normalize = (value = "") => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-BO").trim();
const statusLabel = (status) => status === "identified" ? "Identificada documentalmente" : "Identificación institucional pendiente";
const recordTypeLabel = (type) => type === "identified-fraternity" ? "Fraternidad identificada" : "Registro visual";
const pending = "Pendiente de fuente verificable";
const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));

const renderInventory = () => {
  if (!inventoryList || !inventoryStatus) return;
  const query = normalize(inventorySearch?.value);
  const visible = inventoryRecords.filter((item) => !query || normalize(`${item.name} ${item.code}`).includes(query));
  inventoryList.innerHTML = visible.map((item) => {
    const visual = fraternityPhotoFor(directoryData, dancePhotos, item);
    const thumbnail = visual
      ? `<img class="archive-photo-thumb" src="${escapeHtml(photoThumbnail(visual.media))}" alt="" width="64" height="64" loading="lazy" decoding="async">`
      : `<span class="fraternity-inventory__number" aria-hidden="true">${item.number}</span>`;
    return `<li id="inventario-2017-${item.number}"><button type="button" class="fraternity-inventory__record" data-inventory-record="${item.number}" aria-haspopup="dialog">${thumbnail}<span><strong>${escapeHtml(item.name)}</strong>${visual?.contextual ? "<small>Foto de la danza</small>" : ""}</span><span aria-hidden="true">↗</span></button></li>`;
  }).join("");
  inventoryList.setAttribute("aria-busy", "false");
  inventoryStatus.textContent = `${visible.length} ${visible.length === 1 ? "registro visible" : "registros visibles"} de ${inventoryRecords.length} · inventario histórico 2017`;
};

const createPicture = (record, sizes) => `
  <picture>
    <source srcset="${escapeHtml(photoSrcset(record.media))}" sizes="${sizes}" type="image/webp">
    <img src="${escapeHtml(record.media.src960)}" width="${record.media.width}" height="${record.media.height}" alt="${escapeHtml(record.media.alt)}" loading="lazy" decoding="async">
  </picture>`;

const createRow = (record) => `
  <article class="fraternity-row" data-record-id="${escapeHtml(record.id)}" data-status="${record.documentaryStatus}" data-motion="reveal">
    <figure class="fraternity-row__media" style="--media-position:${record.media.focalPoint}">
      <button class="fraternity-row__preview" type="button" data-open-record="${escapeHtml(record.id)}" aria-haspopup="dialog" aria-label="Ver fotografía y ficha de ${escapeHtml(record.displayName)}">
        ${createPicture(record, "(min-width:768px) 30vw, 100vw")}
        <span aria-hidden="true">↗</span>
      </button>
      <figcaption class="fraternity-row__credit">${record.contextual ? "Foto de la danza · " : ""}${escapeHtml(record.media.author)} · ${escapeHtml(record.media.license)}</figcaption>
    </figure>
    <div class="fraternity-row__body">
      <div class="fraternity-row__meta"><span>${recordTypeLabel(record.recordType)}</span><span class="fraternity-row__status">${statusLabel(record.documentaryStatus)}</span></div>
      <h3>${escapeHtml(record.displayName)}</h3>
      <p>${record.contextual ? `Danza documentada: ${escapeHtml(record.danceReference)}.` : record.documentaryStatus === "identified" ? `Nombre institucional registrado por la fuente fotográfica. Danza: ${escapeHtml(record.danceReference)}.` : `La imagen documenta ${escapeHtml(record.danceReference)} en la festividad; la fuente no identifica la fraternidad.`}</p>
    </div>
    <button class="fraternity-row__action" type="button" data-open-record="${escapeHtml(record.id)}" aria-haspopup="dialog" aria-label="Abrir ficha de ${escapeHtml(record.displayName)}">Ver ficha <span aria-hidden="true">→</span></button>
  </article>`;

function openRecord(record, trigger) {
  if (!dialog || !dialogContent || dialog.open) return false;
  returnFocus = trigger;
  const id = record.id ?? `inventario-2017-${record.number}`;
  const profile = profiles.find(candidate => candidate.records.includes(id));
  const visual = record.media ? record : fraternityPhotoFor(directoryData, dancePhotos, record);
  const documentedName = record.officialName ?? record.name ?? record.displayName;
  const exactName = normalize(documentedName);
  const matches = (candidate, name) => profile?.records.includes(candidate) || normalize(name) === exactName;
  const historical = inventoryRecords.filter(item => matches(`inventario-2017-${item.number}`, item.name));
  const appearances = programs.flatMap(program => program.records
    .filter(item => item.id === id || (!program.provisional && matches(item.id, item.name)))
    .map(item => ({ item, program })));
  const sourceIds = new Set([
    ...(profile?.sourceIds ?? []),
    ...appearances.flatMap(({ item }) => item.sourceIds),
    ...(historical.length ? ["historical-inventory"] : [])
  ]);
  const renderLink = ({ url, label }) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
  const documentaryLinks = [...sourceIds].map(sourceId => sources.get(sourceId)).filter(Boolean)
    .map(source => renderLink({ url: source.url, label: `${source.institution} · ${source.title}` }));
  const photoLinks = [
    ...(visual ? [
      renderLink({ url: visual.media.sourceUrl, label: "Ver fuente fotográfica" }),
      renderLink({ url: visual.media.licenseUrl, label: `Licencia ${visual.media.license}` })
    ] : []),
    ...(profile?.photoReferences ?? []).map(renderLink)
  ];
  const dance = record.dance ?? record.danceReference ?? profile?.dance ?? appearances[0]?.item.dance;
  const fact = (label, value) => `<div><dt>${label}</dt><dd>${escapeHtml(value ?? pending)}</dd></div>`;
  dialogContent.innerHTML = `
    <div class="fraternity-dialog__layout${visual ? "" : " fraternity-dialog__layout--text"}">
      ${visual ? `<figure class="fraternity-dialog__media">
        ${createPicture(visual, "(min-width:768px) 42vw, 100vw")}
        <figcaption>${visual.contextual ? "Foto de referencia de la danza. " : ""}${visual.media.caption ? `${escapeHtml(visual.media.caption)} · ` : ""}${escapeHtml(visual.media.author)} · ${escapeHtml(visual.media.license)}</figcaption>
      </figure>` : ""}
      <div class="fraternity-dialog__content">
        <p class="eyebrow">Ficha documental</p>
        <h2 id="fraternity-dialog-title">${escapeHtml(record.displayName ?? documentedName)}</h2>
        ${record.documentaryStatus === "pending-identification" ? `<p class="fraternity-dialog__status">La fuente fotográfica documenta la danza. La afiliación de la agrupación sigue sin identificar.</p>` : ""}
        ${appearances.some(({ program, item }) => program.provisional && item.id === id) ? `<p class="fraternity-dialog__status">Registro de una transcripción secundaria de la Entrada de 2026. Su horario requiere cotejo con el programa original.</p>` : ""}
        <dl class="fraternity-dialog__facts">
          ${fact("Nombre de la fraternidad", record.documentaryStatus === "pending-identification" ? "Fraternidad sin identificar" : documentedName)}
          ${fact("Danza", dance)}
          ${fact("Fundación", profile?.foundationDate ?? record.foundationDate)}
          ${fact("Integrantes", profile?.memberCount ?? record.memberCount)}
          ${historical.map(item => fact("Nombre en el inventario de 2017", item.name)).join("")}
        </dl>
        <h3>Historia y trayectoria</h3>
        <p>${escapeHtml(profile?.history ?? record.history ?? "No se dispone de una reseña histórica verificada para esta ficha.")}</p>
        ${appearances.length ? `<h3>Participaciones documentadas</h3><ul class="fraternity-dialog__references">${appearances.map(({ item, program }) =>
          `<li><strong>${escapeHtml(program.label)}</strong><br>${escapeHtml(`Posición ${item.order} · ${item.dance}${item.time ? ` · ${item.time} h (${program.provisional ? "hora transcrita" : "hora programada"})` : ""}`)}</li>`).join("")}</ul>` : ""}
        <h3>Fotografías</h3>
        ${visual ? `<p>${visual.contextual ? "Fotografía de referencia de la danza, sin identificación de esta fraternidad. " : ""}${escapeHtml(`${visual.media.author} · ${visual.media.year} · ${visual.media.license}`)}</p>`
          : `<p>Sin fotografía incorporada con identificación y permiso de reutilización comprobados.</p>`}
        ${photoLinks.length ? `<ul class="fraternity-dialog__references">${photoLinks.map(link => `<li>${link}</li>`).join("")}</ul>` : ""}
        ${documentaryLinks.length ? `<h3>Fuentes documentales</h3><ul class="fraternity-dialog__references">${documentaryLinks.map(link => `<li>${link}</li>`).join("")}</ul>` : ""}
      </div>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = "hidden";
  closeDialogButton?.focus();
  return true;
}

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

const updateFilterState = () => {
  statusFilters?.querySelectorAll("[data-status]").forEach((button) => {
    const selected = button.dataset.status === activeStatus;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
};

const render = () => {
  if (!list || !search || !sort) return;
  const query = normalize(search.value);
  let results = records.filter((record) => {
    const corpus = normalize([record.displayName, record.officialName, record.danceReference].filter(Boolean).join(" "));
    return (!query || corpus.includes(query)) && (activeStatus === "all" || record.documentaryStatus === activeStatus);
  });
  if (sort.value === "name") results = [...results].sort((a, b) => a.displayName.localeCompare(b.displayName, "es-BO"));
  list.innerHTML = results.map(createRow).join("");
  list.setAttribute("aria-busy", "false");
  emptyState.hidden = results.length > 0;
  if (resultCount) resultCount.textContent = `${results.length} ${results.length === 1 ? "registro visible" : "registros visibles"} de ${records.length}`;
  updateFilterState();
  applyMotion();
};

const initHeroMotion = () => {
  if (reducedMotion.matches) return;
  const elements = [document.querySelector(".fraternities-hero__eyebrow"), document.querySelector(".fraternities-hero h1"), document.querySelector(".fraternities-hero__lead"), document.querySelector(".fraternities-hero__status"), document.querySelector(".fraternities-hero .button"), document.querySelector(".fraternities-hero__media")].filter(Boolean);
  elements.forEach((element, index) => { element.classList.add("fraternity-motion-hero"); element.style.setProperty("--motion-delay", `${70 + index * 85}ms`); });
  document.documentElement.classList.add("motion-enabled");
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
};

async function loadRecords() {
  try {
    const [response, photos] = await Promise.all([fetch("../data/fraternidades.json"), loadDancePhotos()]);
    dancePhotos = photos;
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    directoryData = data;
    records = [...(data.items ?? [])];
    inventoryRecords = data.officialInventory?.items ?? [];
    programs = data.programs ?? [];
    profiles = data.profiles ?? [];
    const verifiedEntries = programs.find(program => program.id === "promesa-2026")?.records ?? [];
    for (const profile of profiles) {
      if (profile.visualRecordId) continue;
      const entry = verifiedEntries.find(candidate => profile.records.includes(candidate.id));
      if (!entry) continue;
      const visual = fraternityPhotoFor(data, dancePhotos, entry);
      if (!visual) continue;
      records.push({
        ...entry, ...visual, displayName: entry.name, danceReference: entry.dance,
        recordType: "identified-fraternity", documentaryStatus: "identified"
      });
    }
    sources = new Map((data.inventorySources ?? []).map(source => [source.id, source]));
    if (data.officialInventory?.source) sources.set("historical-inventory", data.officialInventory.source);
    document.querySelector("[data-count-all]").textContent = records.length;
    document.querySelector("[data-count-identified]").textContent = records.filter((item) => item.documentaryStatus === "identified").length;
    document.querySelector("[data-count-pending]").textContent = records.filter((item) => item.documentaryStatus === "pending-identification").length;
    render();
    renderInventory();
    revealInventoryDestination();
  } catch (error) {
    list?.setAttribute("aria-busy", "false");
    inventoryList?.setAttribute("aria-busy", "false");
    if (inventoryStatus) inventoryStatus.textContent = "No se pudo cargar el inventario histórico. El documento original sigue disponible.";
    if (resultCount) resultCount.textContent = "No fue posible cargar los registros.";
    if (emptyState) { emptyState.hidden = false; emptyState.querySelector("h3").textContent = "Datos temporalmente no disponibles"; emptyState.querySelector("p").textContent = "Abre esta página mediante un servidor local para cargar data/fraternidades.json."; }
    console.error("No se pudieron cargar las fraternidades", error);
  }
}

function revealInventoryDestination() {
  if (!/^#inventario-2017-\d+$/.test(location.hash)) return;
  const row = document.getElementById(location.hash.slice(1));
  row?.scrollIntoView({ block: "center" });
  row?.querySelector("button")?.focus({ preventScroll: true });
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
applyMotion();
loadRecords();
search?.addEventListener("input", render);
inventorySearch?.addEventListener("input", renderInventory);
window.addEventListener("hashchange", revealInventoryDestination);
sort?.addEventListener("change", render);
statusFilters?.addEventListener("click", (event) => { const button = event.target.closest("[data-status]"); if (!button) return; activeStatus = button.dataset.status; render(); });
document.querySelector("[data-focus-search]")?.addEventListener("click", () => { document.querySelector("#directorio")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }); window.setTimeout(() => search?.focus(), reducedMotion.matches ? 0 : 480); });
list?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-record]") ?? event.target.closest(".fraternity-row")?.querySelector("[data-open-record]");
  if (!trigger) return;
  const record = records.find((item) => item.id === trigger.dataset.openRecord);
  if (record) openRecord(record, trigger);
});
inventoryList?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-inventory-record]");
  if (!trigger) return;
  const record = inventoryRecords.find(item => item.number === Number(trigger.dataset.inventoryRecord));
  if (record) openRecord(record, trigger);
});
document.addEventListener("fraternity:open-profile", (event) => {
  const { record, trigger } = event.detail;
  if (programs.length && openRecord(record, trigger)) event.preventDefault();
});
closeDialogButton?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener("close", () => { document.body.style.removeProperty("overflow"); if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus(); });
