import { initMobileMenu } from "../navigation.js";
import { dateOnlyEdition } from "../edition-date.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mapElement = document.querySelector("#route-map");
const networkStatus = document.querySelector("#map-network-status");
const offlinePanel = document.querySelector("[data-map-offline]");
const historyList = document.querySelector("[data-history-list]");
const routeEdition = document.querySelector("[data-route-edition]");
const routeSelection = document.querySelector("[data-route-selection]");
const routePoints = document.querySelector("[data-map-points]");
const agendaYear = document.querySelector("[data-agenda-year]");
const agendaType = document.querySelector("[data-agenda-type]");
const agendaSearch = document.querySelector("[data-agenda-search]");
const agendaCount = document.querySelector("[data-agenda-count]");
const agendaResults = document.querySelector("[data-agenda-results]");
let documentaryData = null;
let map = null;
let historicalLayer = null;
let tileLayer = null;
let tileLoaded = false;
let tileErrors = 0;
let pointMarkers = [];
let localRoads = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
const normalize = (value) => String(value ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
const getOfficialRoute = () => {
  const route = documentaryData?.currentRoute;
  return route?.status === "verified-official" && route.edition
    && route.start && route.finish && route.sourceIds.some(id => documentaryData.sources.some(source => source.id === id)) ? route : null;
};
const selectedRoute = () => routeEdition?.value === "official"
  ? getOfficialRoute() : documentaryData?.historicalRoutes.find(({edition}) => String(edition) === routeEdition?.value);
const setOptions = (element, options) => {
  element.replaceChildren(...options.map(([label,value]) => new Option(label,value)));
};
const drawHistory = () => {
  const route = selectedRoute();
  document.querySelector("[data-route-label]").textContent = routeEdition.value === "official" ? "Recorrido oficial" : "Archivo histórico";
  const points = route?.points ?? [];
  if (routeSelection) routeSelection.textContent = points.length
    ? `${route.edition} · ${points.length} puntos para explorar`
    : `${route?.edition ?? ""} · itinerario textual disponible`;
  historyList?.querySelectorAll("details").forEach(details => { details.open = details.dataset.edition === routeEdition?.value; });
  routePoints.hidden = points.length === 0;
  if (routePoints.dataset.edition !== routeEdition.value) {
    routePoints.dataset.edition = routeEdition.value;
    routePoints.replaceChildren(...points.map(({ label }, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.mapPoint = index;
      button.append(Object.assign(document.createElement("span"), { textContent: index + 1 }), label);
      button.firstChild.setAttribute("aria-hidden", "true");
      item.append(button);
      return item;
    }));
  }
  if (!map || !historicalLayer) return;
  historicalLayer.clearLayers();
  const segments = (route?.mappedSegments ?? []).filter(segment => segment.status === "orientative-verified-segment");
  const colors = getComputedStyle(mapElement);
  const lineColor = colors.getPropertyValue("--color-violeta-intenso").trim();
  for (const segment of segments) {
    window.L.polyline(segment.coordinates, { color: "#fff", weight: 9, interactive: false }).addTo(historicalLayer);
    window.L.polyline(segment.coordinates, { color: lineColor, weight: 5, dashArray: "8 6", interactive: false }).addTo(historicalLayer);
  }
  pointMarkers = points.map((point, index) => {
    const popup = document.createElement("div");
    const title = Object.assign(document.createElement("strong"), { textContent: point.label });
    const link = document.createElement("a");
    link.href = point.source;
    link.textContent = "Referencia en OpenStreetMap";
    popup.append(title, document.createElement("br"), point.note, document.createElement("br"), link);
    const icon = window.L.divIcon({
      className: "route-map-pin", html: String(index + 1), iconSize: [36, 36], iconAnchor: [18, 18], popupAnchor: [0, -20]
    });
    const marker = window.L.marker(point.coordinates, { icon, title: point.label })
      .bindPopup(popup, { maxWidth: 240, autoPanPadding: [12, 12] }).addTo(historicalLayer);
    marker.getElement().setAttribute("aria-label", point.label);
    return marker;
  });
  mapElement.dataset.markerLayers = String(points.length);
  mapElement.dataset.routeLayers = String(segments.length);
  if (points.length >= 2) map.fitBounds(points.map(point=>point.coordinates), {padding:[36,36],maxZoom:15,animate:false});
  else if (points.length === 1) map.setView(points[0].coordinates,15,{animate:false});
  else {
    const {latitude,longitude,zoom} = documentaryData.map.viewport;
    map.setView([latitude,longitude],zoom,{animate:false});
  }
};

const renderAgenda = () => {
  const sources = new Map(documentaryData.sources.map(source => [source.id,source]));
  const terms = normalize(agendaSearch.value).split(/\s+/).filter(Boolean);
  const filtered = documentaryData.historicalActivities.filter((item) => {
    const text = normalize([item.name,item.place,item.description].join(" "));
    return (!agendaYear.value || String(item.edition) === agendaYear.value)
      && (!agendaType.value || item.type === agendaType.value)
      && terms.every(term=>text.includes(term));
  });
  agendaCount.textContent = filtered.length ? `${filtered.length} actividades en el archivo` : "Sin actividades para esta búsqueda.";
  agendaResults.innerHTML = filtered.map((item) => {
    const date = new Intl.DateTimeFormat("es-BO",{dateStyle:"long",timeZone:"UTC"}).format(new Date(item.date));
    const links = item.sourceIds.map(id=>sources.get(id)).filter(Boolean).map(source=>`<a href="${escapeHtml(source.url)}">${escapeHtml(source.institution)} · ${escapeHtml(source.title)}</a>`).join("<br>");
    const roster = item.rosterId ? `<p><a href="fraternidades.html?programa=${escapeHtml(item.rosterId)}#programacion-fraternidades">Consultar rol de fraternidades</a></p>` : "";
    return `<li id="actividad-${escapeHtml(item.id)}" tabindex="-1"><span class="eyebrow">Edición ${item.edition}</span><h4>${escapeHtml(item.name)}</h4><p><time datetime="${item.date}">${date}</time>${item.time ? ` · ${escapeHtml(item.time)}` : ""} · ${escapeHtml(item.place)}</p><p>${escapeHtml(item.description)}</p>${roster}${links}</li>`;
  }).join("");
};

const initAgenda = () => {
  const activities = documentaryData.historicalActivities;
  const editions = [...new Set(activities.map(item => item.edition))].sort((a,b)=>b-a);
  setOptions(agendaYear, [["Todas",""], ...editions.map(value=>[String(value),String(value)])]);
  setOptions(agendaType, [["Todas",""], ...[...new Set(activities.map(item=>item.type))].map(value=>[value,value])]);
  const requested = new URLSearchParams(location.search).get("edicion");
  agendaYear.value = editions.map(String).includes(requested) ? requested : String(editions[0]);
  [agendaYear,agendaType].forEach(control=>control.addEventListener("change",renderAgenda));
  agendaSearch.addEventListener("input",renderAgenda);
  renderAgenda();
  const revealActivity = () => {
    const entry = activities.find(item=>location.hash === `#actividad-${item.id}`);
    if (!entry) return;
    agendaYear.value = String(entry.edition);
    agendaType.value = "";
    agendaSearch.value = "";
    renderAgenda();
    requestAnimationFrame(()=>{
      const target = document.getElementById(`actividad-${entry.id}`);
      target?.scrollIntoView();
      target?.focus({preventScroll:true});
    });
  };
  revealActivity();
  window.addEventListener("hashchange",revealActivity);
  const next = documentaryData.nextEdition;
  document.querySelector("[data-next-program-title]").textContent = `Programación ${next.edition} · por confirmar`;
  const source = documentaryData.sources.find(({id}) => id === next.sourceId);
  const date = new Date(next.startsAt);
  const announced = dateOnlyEdition(documentaryData);
  const exactDate = next.status === "verified-official" && next.startsAt && source && Number.isFinite(date.getTime());
  if (announced || exactDate) {
    document.querySelector("[data-next-program-title]").textContent = `Entrada ${next.edition} · fecha anunciada`;
    const note = document.querySelector("[data-next-program-note]");
    const sourceLink = document.createElement("a");
    sourceLink.href = source.url;
    sourceLink.textContent = source.institution;
    const label = announced ? `${announced.label}. Hora, recorrido y programación detallada por confirmar.`
      : new Intl.DateTimeFormat("es-BO",{dateStyle:"long",timeStyle:"short",timeZone:"America/La_Paz"}).format(date);
    note.replaceChildren(label, " · ", sourceLink);
  }
  const nextEvents = document.querySelector("[data-verified-agenda]");
  const confirmed = documentaryData.verifiedActivities.filter(item => item.edition === next.edition && item.status === "verified-official");
  for (const item of confirmed) {
    const officialSource = documentaryData.sources.find(entry => item.sourceIds.includes(entry.id));
    if (!officialSource) continue;
    const row = document.createElement("li");
    const title = document.createElement("h4");
    title.textContent = item.name;
    const when = document.createElement("p");
    when.textContent = [item.date, item.time, item.place].filter(Boolean).join(" · ");
    const description = document.createElement("p");
    description.textContent = item.description;
    const link = document.createElement("a");
    link.href = officialSource.url;
    link.textContent = officialSource.institution;
    row.append(title,when,description,link);
    nextEvents.querySelector("ul").append(row);
    nextEvents.hidden = false;
  }
};

const setMapStatus = (message, offline = false) => {
  if (networkStatus) {
    networkStatus.lastChild.textContent = ` ${message}`;
    networkStatus.classList.toggle("is-offline", offline);
  }
  if (offlinePanel) offlinePanel.hidden = !offline;
};

const showFallbackMap = () => {
  if (tileLoaded) return;
  setMapStatus(localRoads ? "Base de calles disponible sin teselas." : "Mapa base sin conexión. Consulta el itinerario textual.", true);
  if (localRoads) {
    offlinePanel.firstElementChild.textContent = "Calles de referencia de La Paz";
    offlinePanel.lastElementChild.textContent = "La base local cubre el entorno del recorrido histórico de 2026.";
  }
};

const loadLocalRoads = async () => {
  try {
    const response = await fetch(new URL("../../data/calles-la-paz.geojson", import.meta.url));
    if (!response.ok || tileLoaded) return;
    const data = await response.json();
    if (tileLoaded) return;
    map.createPane("localRoads").style.zIndex = "220";
    localRoads = window.L.geoJSON(data, {
      pane: "localRoads", interactive: false,
      style: ({ properties }) => ({
        color: properties.major ? "#8d8197" : "#b9adb8",
        weight: properties.major ? 2.5 : 1.25,
        opacity: .9
      })
    }).addTo(map);
    showFallbackMap();
  } catch {
    // Los puntos y el itinerario textual funcionan aunque falte la base local.
  }
};

const initMap = () => {
  if (!mapElement || !window.L || !documentaryData) {
    setMapStatus("No se pudo iniciar el mapa base.", true);
    return;
  }
  const { latitude, longitude, zoom } = documentaryData.map.viewport;
  map = window.L.map(mapElement, {
    center: [latitude, longitude], zoom, minZoom: 10, maxZoom: 18, zoomControl: true,
    keyboard: true, scrollWheelZoom: false, fadeAnimation: !reducedMotion.matches, zoomAnimation: !reducedMotion.matches
  });
  map.attributionControl.addAttribution(`<a href="${documentaryData.map.attributionUrl}" target="_blank" rel="noreferrer">${documentaryData.map.attribution}</a>`);
  historicalLayer = window.L.layerGroup().addTo(map);
  tileLayer = window.L.tileLayer(documentaryData.map.tileUrl, {
    maxZoom: 19
  });
  tileLayer.on("tileload", () => {
    if (tileLoaded) return;
    tileLoaded = true;
    localRoads?.remove();
    setMapStatus("Mapa base conectado. Referencias del archivo histórico.");
  });
  tileLayer.on("tileerror", () => {
    tileErrors += 1;
    if (!tileLoaded && tileErrors >= 3) showFallbackMap();
  });
  tileLayer.addTo(map);
  map.whenReady(() => map.invalidateSize({ animate: false }));
  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => map?.invalidateSize({ animate: false }));
    resizeObserver.observe(mapElement);
  }
  mapElement.dataset.mapReady = "true";
  mapElement.dataset.routeLayers = "0";
  mapElement.dataset.markerLayers = "0";
  map.on("zoomend", () => { mapElement.dataset.mapZoom = String(map.getZoom()); });
  mapElement.dataset.mapZoom = String(map.getZoom());
  drawHistory();
  loadLocalRoads();
  window.setTimeout(showFallbackMap, 6000);
};

const renderHistory = () => {
  if (!historyList || !documentaryData) return;
  const sources = new Map(documentaryData.sources.map((source) => [source.id, source]));
  const officialRoute = getOfficialRoute();
  const routes = officialRoute ? [officialRoute, ...documentaryData.historicalRoutes] : documentaryData.historicalRoutes;
  historyList.innerHTML = routes.map((route) => {
    const source = sources.get(route.sourceIds[0]);
    const isOfficial = route === officialRoute;
    const references = (route.points ?? []).map(point => `<li><a href="${escapeHtml(point.source)}">${escapeHtml(point.label)}</a> · ${escapeHtml(point.note)}</li>`).join("");
    const itinerary = route.itinerary?.length ? `<p><strong>Itinerario:</strong></p><ol>${route.itinerary.map((place) => `<li>${escapeHtml(place)}</li>`).join("")}</ol>` : "";
    return `<details data-edition="${isOfficial ? "official" : route.edition}"><summary>${isOfficial ? "Recorrido" : "Antecedente"} ${route.edition}<span>${isOfficial ? "Recorrido oficial" : "Archivo histórico"}</span></summary><div class="route-history__content"><p><strong>Inicio:</strong> ${escapeHtml(route.start)}<br><strong>Final:</strong> ${escapeHtml(route.finish)}</p><p>${escapeHtml(route.note ?? "")}</p>${itinerary}${references ? `<h4>Referencias cartográficas</h4><ul>${references}</ul>` : ""}${source ? `<p class="route-history__source"><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">Fuente: ${escapeHtml(source.institution)} <span aria-hidden="true">↗</span></a></p>` : ""}</div></details>`;
  }).join("");
};

const applyMotion = () => {
  const elements = [...document.querySelectorAll('[data-motion="reveal"]:not(.is-visible)')];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) { elements.forEach((element) => element.classList.add("is-visible")); return; }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (!entry.isIntersecting) return; entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }), { rootMargin: "0px 0px -8%", threshold: .08 });
  elements.forEach((element, index) => { element.style.setProperty("--motion-delay", `${Math.min(index * 55, 220)}ms`); observer.observe(element); });
};

const initHeroMotion = () => {
  if (reducedMotion.matches) return;
  const elements = [document.querySelector(".route-hero__eyebrow"), document.querySelector(".route-hero h1"), document.querySelector(".route-hero__lead"), document.querySelector(".route-hero__status"), document.querySelector(".route-hero .button"), document.querySelector(".route-hero__media")].filter(Boolean);
  elements.forEach((element, index) => { element.classList.add("route-motion-hero"); element.style.setProperty("--motion-delay", `${70 + index * 85}ms`); });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
};

const initTopicNavigation = () => {
  const links = [...document.querySelectorAll("[data-topic-link]")];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (!visible) return; links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${visible.target.id}`)); }, { rootMargin: "-24% 0px -55%", threshold: [0, .2, .5] });
  sections.forEach((section) => observer.observe(section));
};

async function loadData() {
  try {
    const response = await fetch("../data/recorrido-agenda.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    documentaryData = await response.json();
    renderHistory();
    const choices = documentaryData.historicalRoutes.map(item=>[`${item.edition} · archivo`,String(item.edition)]);
    const officialRoute = getOfficialRoute();
    if (officialRoute) choices.unshift([`${officialRoute.edition} · oficial`,"official"]);
    document.querySelector("[data-map-notice]").hidden = Boolean(officialRoute);
    setOptions(routeEdition,choices);
    const requestedRoute = new URLSearchParams(location.search).get("mapa");
    if ([...routeEdition.options].some(option => option.value === requestedRoute)) routeEdition.value = requestedRoute;
    routeEdition.addEventListener("change",drawHistory);
    initAgenda();
    drawHistory();
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        if (!map) initMap();
      }, {rootMargin:"320px"});
      observer.observe(mapElement);
      mapElement.addEventListener("focus", () => { if (!map) initMap(); }, {once:true});
    } else initMap();
  } catch (error) {
    setMapStatus("No se pudieron cargar los datos documentales.", true);
    if (historyList) historyList.innerHTML = "<p>No fue posible cargar los antecedentes documentales.</p>";
    if (agendaCount) agendaCount.textContent = "No fue posible cargar la agenda histórica.";
    console.error("No se pudo cargar Recorrido y Agenda", error);
  }
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
initTopicNavigation();
applyMotion();
loadData();

routePoints?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-map-point]");
  if (!button || !documentaryData) return;
  if (!map) initMap();
  const marker = pointMarkers[Number(button.dataset.mapPoint)];
  if (!marker) return;
  map.setView(marker.getLatLng(), Math.max(map.getZoom(), 15), { animate: false });
  mapElement.scrollIntoView({ block: "nearest" });
  marker.openPopup();
  const popup = marker.getPopup().getElement();
  if (popup) {
    popup.tabIndex = -1;
    popup.focus({ preventScroll: true });
    marker.once("popupclose", () => {
      if (document.activeElement === document.body) button.focus({ preventScroll: true });
    });
  }
});

document.querySelector("[data-reset-map]")?.addEventListener("click", () => {
  if (!documentaryData) return;
  if (!map) initMap();
  if (!map) return;
  map.invalidateSize({ animate: false });
  drawHistory();
  mapElement?.focus();
});
document.querySelector("[data-focus-agenda]")?.addEventListener("click", () => {
  document.querySelector("#agenda")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
  window.setTimeout(() => document.querySelector("#agenda")?.focus(), reducedMotion.matches ? 0 : 480);
});
