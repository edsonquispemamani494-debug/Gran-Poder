const element = (tag, text) => Object.assign(document.createElement(tag), { textContent: text ?? "" });
const localUrl = (path) => new URL(`../${path}`, import.meta.url).href;

function externalLink(label, href) {
  return Object.assign(element("a", label), { href, target: "_blank", rel: "noreferrer" });
}

function createPointDialog() {
  const dialog = document.createElement("dialog");
  dialog.className = "route-point-dialog";
  dialog.setAttribute("aria-labelledby", "route-point-title");
  dialog.innerHTML = `
    <header class="route-point-dialog__header">
      <p data-point-counter aria-live="polite"></p>
      <h2 id="route-point-title"></h2>
      <button type="button" data-point-close aria-label="Cerrar ficha" autofocus>×</button>
    </header>
    <div class="route-point-dialog__body" data-point-body></div>
    <footer class="route-point-dialog__navigation">
      <button class="button button--outline" type="button" data-point-previous>← Anterior</button>
      <button class="button button--primary" type="button" data-point-next>Siguiente →</button>
    </footer>`;
  document.body.append(dialog);
  return dialog;
}

export function createRouteExplorer(map, pointList, photos = [], follow) {
  const layers = window.L.layerGroup().addTo(map);
  const leaders = window.L.layerGroup().addTo(map);
  const credits = new Map(photos.map(photo => [photo.id, photo]));
  let points = [];
  let markers = [];
  let edition;
  let selected = 0;
  let dialog;
  let opener;

  function spreadMarkers() {
    leaders.clearLayers();
    const placed = [];
    const offsets = [[0, 0], [0, -30], [30, 0], [0, 30], [-30, 0], [24, -24], [24, 24], [-24, 24], [-24, -24]];
    const size = map.getSize();
    for (const [index, marker] of markers.entries()) {
      const coordinates = points[index].coordinates;
      const origin = map.latLngToContainerPoint(coordinates);
      const onScreen = origin.x >= 0 && origin.y >= 0 && origin.x <= size.x && origin.y <= size.y;
      const candidates = [...offsets, ...offsets.slice(1).map(offset => offset.map(value => value * 2))];
      const position = candidates.map(offset => origin.add(offset)).find(candidate =>
        (!onScreen || (candidate.x >= 15 && candidate.y >= 15 && candidate.x <= size.x - 15 && candidate.y <= size.y - 15)) &&
        placed.every(other => other.distanceTo(candidate) >= 27)) ?? origin;
      placed.push(position);
      const location = map.containerPointToLatLng(position);
      marker.setLatLng(location);
      if (!position.equals(origin)) {
        window.L.polyline([coordinates, location], {
          className: "route-explorer__leader", weight: 1.5, interactive: false
        }).addTo(leaders);
      }
    }
  }
  map.on("zoomend resize", spreadMarkers);
  follow?.addEventListener("click", () => openPoint(0, follow));

  function renderPoint(index) {
    selected = index;
    const point = points[index];
    const marker = markers[index];
    for (const [position, item] of markers.entries()) {
      item.setZIndexOffset(position === index ? 500 : 0);
      const control = pointList.children[position]?.firstElementChild;
      for (const target of [item.getElement(), control]) {
        target?.classList.toggle("is-current", position === index);
        if (position === index) target?.setAttribute("aria-current", "location");
        else target?.removeAttribute("aria-current");
      }
    }
    map.panInside(marker.getLatLng(), { padding: [24, 24], animate: false });
    dialog.querySelector("[data-point-counter]").textContent = `Punto ${index + 1} de ${points.length} · ${edition}`;
    dialog.querySelector("h2").textContent = point.label;
    const body = dialog.querySelector("[data-point-body]");
    body.replaceChildren();

    const photo = credits.get(point.photoId);
    if (photo) {
      const figure = element("figure");
      const image = Object.assign(element("img"), {
        src: localUrl(photo.localFiles[0]), alt: photo.alt,
        width: photo.width, height: photo.height, decoding: "async"
      });
      const caption = element("figcaption");
      caption.append(`${photo.caption ?? photo.alt} · `, externalLink(photo.author, photo.sourceUrl), " · ",
        externalLink(photo.license, photo.licenseUrl));
      image.addEventListener("error", () => {
        figure.replaceWith(element("p", "La fotografía no está disponible en este momento."));
      }, { once: true });
      figure.append(image, caption);
      body.append(figure);
    }
    body.append(element("p", point.note));
    const links = element("div");
    links.className = "route-point-dialog__links";
    links.append(externalLink("Ver ubicación en OpenStreetMap ↗", point.source));
    if (point.contextUrl) links.append(externalLink("Ver cobertura y fotos de AMUN ↗", point.contextUrl));
    body.append(links);
    dialog.querySelector(".route-point-dialog__navigation").hidden = points.length < 2;
    dialog.scrollTop = 0;
  }

  function openPoint(index, trigger) {
    if (!dialog) {
      dialog = createPointDialog();
      dialog.querySelector("[data-point-close]").addEventListener("click", () => dialog.close());
      dialog.querySelector("[data-point-previous]").addEventListener("click", () => renderPoint((selected + points.length - 1) % points.length));
      dialog.querySelector("[data-point-next]").addEventListener("click", () => renderPoint((selected + 1) % points.length));
      dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => {
        if (opener?.isConnected) opener.focus({ preventScroll: true });
      });
    }
    opener = trigger;
    renderPoint(index);
    if (!dialog.open) dialog.showModal();
  }

  function fit(viewport) {
    if (points.length > 1) map.fitBounds(points.map(({ coordinates }) => coordinates), { padding: [42, 37], maxZoom: 16, animate: false });
    else if (points.length === 1) map.setView(points[0].coordinates, 15, { animate: false });
    else if (viewport) map.setView([viewport.latitude, viewport.longitude], viewport.zoom, { animate: false });
  }

  function show(route, viewport) {
    if (dialog?.open) dialog.close();
    edition = route?.edition;
    points = route?.points ?? [];
    layers.clearLayers();
    leaders.clearLayers();
    markers = [];
    fit(viewport);
    const segments = (route?.mappedSegments ?? []).filter(segment =>
      ["orientative-verified-segment", "reconstructed-historical-segment"].includes(segment.status));
    for (const segment of segments) {
      window.L.polyline(segment.coordinates, { color: "#fff", weight: 8, interactive: false }).addTo(layers);
    }
    for (const segment of segments) {
      const reconstructed = segment.status === "reconstructed-historical-segment";
      window.L.polyline(segment.coordinates, {
        className: "route-explorer__segment", weight: 5, dashArray: reconstructed ? "8 5" : null, interactive: false
      }).addTo(layers);
    }
    markers = points.map((point, index) => {
      const icon = window.L.divIcon({
        className: "route-map-pin", html: String(index + 1), iconSize: [26, 26], iconAnchor: [13, 13]
      });
      const marker = window.L.marker(point.coordinates, { icon, title: point.shortLabel ?? point.label }).addTo(layers);
      const trigger = marker.getElement();
      trigger.dataset.pointKind = point.kind ?? "";
      trigger.setAttribute("aria-label", point.label);
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("keydown", (event) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        openPoint(index, trigger);
      });
      marker.on("click", () => openPoint(index, trigger));
      return marker;
    });
    spreadMarkers();
    pointList.hidden = points.length === 0;
    const details = pointList.closest("details");
    if (details) {
      details.hidden = points.length === 0;
      details.querySelector("summary").textContent = `Ver los ${points.length} puntos`;
    }
    if (follow) follow.hidden = points.length === 0;
    pointList.replaceChildren(...points.map((point, index) => {
      const item = element("li");
      const button = Object.assign(element("button"), { type: "button" });
      button.dataset.mapPoint = index;
      button.setAttribute("aria-haspopup", "dialog");
      const number = element("span", index + 1);
      number.setAttribute("aria-hidden", "true");
      button.append(number, element("strong", point.shortLabel ?? point.label), element("span", "↗"));
      button.lastElementChild.setAttribute("aria-hidden", "true");
      button.addEventListener("click", () => openPoint(index, button));
      item.append(button);
      return item;
    }));
    const container = map.getContainer();
    container.dataset.markerLayers = points.length;
    container.dataset.routeLayers = segments.length;
  }

  return { show, fit };
}

export function addRouteControls(map, { attributionUrl, attribution }) {
  window.L.control.zoom({ zoomInTitle: "Acercar mapa", zoomOutTitle: "Alejar mapa" }).addTo(map);
  map.attributionControl.setPrefix(false);
  map.attributionControl.addAttribution(externalLink(attribution, attributionUrl).outerHTML);
}

export async function addLocalRoads(map, isNeeded = () => true) {
  const response = await fetch(localUrl("data/calles-la-paz.geojson"));
  if (!response.ok) throw new Error("Base de calles no disponible");
  const data = await response.json();
  if (!isNeeded()) return null;
  map.createPane("localRoads").style.zIndex = "220";
  return window.L.geoJSON(data, {
    pane: "localRoads", interactive: false,
    style: ({ properties }) => ({
      color: properties.major ? "#978c9b" : "#b6aab3",
      weight: properties.major ? 1.9 : 1, opacity: .8
    })
  }).addTo(map);
}

export async function loadRoutePhotoCredits() {
  try {
    const response = await fetch(localUrl("data/photo-credits.json"));
    if (!response.ok) return [];
    return (await response.json()).photos.filter(photo =>
      photo.status === "verified-and-integrated" && photo.placements.includes("Mapa del recorrido"));
  } catch {
    return [];
  }
}
