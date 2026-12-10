import { addLocalRoads, addRouteControls, createRouteExplorer, loadRoutePhotoCredits } from "../route-explorer.js";

const preview = document.querySelector("[data-home-route]");
const canvas = preview.querySelector("[data-home-map]");
const list = preview.querySelector("ol");

async function init() {
  if (!window.L) return;
  try {
    const [response, photos] = await Promise.all([
      fetch(new URL("../../data/recorrido-agenda.json", import.meta.url)), loadRoutePhotoCredits()
    ]);
    if (!response.ok) return;
    const data = await response.json();
    const route = data.historicalRoutes.find(({ edition }) => edition === Number(preview.dataset.homeRoute));
    if (!route?.points?.length) return;
    canvas.hidden = false;
    const map = window.L.map(canvas, {
      minZoom: 11, maxZoom: 18, zoomSnap: .5, scrollWheelZoom: false, zoomAnimation: false, zoomControl: false
    });
    addRouteControls(map, data.map);
    const explorer = createRouteExplorer(map, list, photos, preview.querySelector("[data-follow-route]"));
    explorer.show(route, data.map.viewport);
    const reset = preview.querySelector("[data-home-map-reset]");
    reset.hidden = false;
    reset.addEventListener("click", () => explorer.fit());
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        map.invalidateSize({ animate: false });
        explorer.fit();
      }).observe(canvas);
    }
    addLocalRoads(map).catch(() => { /* Los puntos siguen disponibles con la base vacía. */ });
  } catch {
    canvas.hidden = true;
  }
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    init();
  }, { rootMargin: "350px" });
  observer.observe(preview);
} else init();
