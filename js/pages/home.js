const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const hero = document.querySelector(".home-hero");

function resetHero() {
  hero.style.removeProperty("--hero-x");
  hero.style.removeProperty("--hero-y");
}

let scrollFrame = 0;
function updateScrollLayer() {
  scrollFrame = 0;
  if (reducedMotion.matches || !finePointer.matches) {
    hero.style.removeProperty("--hero-scroll");
    return;
  }
  hero.style.setProperty("--hero-scroll", `${Math.min(window.scrollY * .035, 12)}px`);
}

window.addEventListener("scroll", () => {
  if (!scrollFrame && !reducedMotion.matches && finePointer.matches) {
    scrollFrame = requestAnimationFrame(updateScrollLayer);
  }
}, { passive: true });
reducedMotion.addEventListener("change", updateScrollLayer);
finePointer.addEventListener("change", updateScrollLayer);

hero.addEventListener("pointermove", (event) => {
  if (reducedMotion.matches || !finePointer.matches || event.pointerType === "touch") return;
  const rect = hero.getBoundingClientRect();
  hero.style.setProperty("--hero-x", `${((event.clientX - rect.left) / rect.width - .5) * 14}px`);
  hero.style.setProperty("--hero-y", `${((event.clientY - rect.top) / rect.height - .5) * 10}px`);
});
hero.addEventListener("pointerleave", resetHero);
reducedMotion.addEventListener("change", resetHero);

const rail = document.querySelector(".home-gallery__rail");
const controls = document.querySelector(".home-gallery__controls");
const previous = controls.querySelector('[data-gallery-step="-1"]');
const next = controls.querySelector('[data-gallery-step="1"]');

function syncGallery() {
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  previous.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft >= maxScroll - 2;
}

controls.hidden = false;
for (const button of [previous, next]) {
  button.addEventListener("click", () => {
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap);
    const step = rail.firstElementChild.offsetWidth + gap;
    rail.scrollBy({
      left: step * Number(button.dataset.galleryStep),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
}
rail.addEventListener("scroll", syncGallery, { passive: true });
new ResizeObserver(syncGallery).observe(rail);
syncGallery();

const videoButton = document.querySelector("[data-home-video]");
const videoStatus = document.querySelector("[data-home-video-status]");
videoButton.hidden = false;
videoButton.addEventListener("click", async () => {
  videoButton.disabled = true;
  videoStatus.hidden = true;
  try {
    const response = await fetch(new URL("../../data/multimedia.json", import.meta.url));
    if (!response.ok) throw new Error("Registro audiovisual no disponible");
    const { videos } = await response.json();
    const video = videos.items.find(({ id }) => id === "unesco-gran-poder-2019");
    if (video?.embedStatus !== "verified-official-player") throw new Error("Reproductor sin verificar");
    const url = new URL(video.embedUrl);
    if (url.origin !== "https://www.youtube-nocookie.com") throw new Error("Proveedor inesperado");
    url.searchParams.set("autoplay", "1");
    const player = document.createElement("iframe");
    player.title = video.title;
    player.src = url.href;
    player.allow = "autoplay; fullscreen";
    player.allowFullscreen = true;
    videoButton.parentElement.replaceChildren(player);
    player.focus();
  } catch {
    videoStatus.hidden = false;
    videoStatus.textContent = "No se pudo cargar el reproductor. Puedes consultar el registro audiovisual.";
    videoButton.disabled = false;
  }
});
