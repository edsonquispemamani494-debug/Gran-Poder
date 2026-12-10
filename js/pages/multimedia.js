import { initMobileMenu } from "../navigation.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const videoPlayer = document.querySelector("[data-video-player]");
const videoList = document.querySelector("[data-video-list]");
const videoDocumentation = document.querySelector("[data-video-documentation]");
const interviewList = document.querySelector("[data-interview-list]");
const galleryRail = document.querySelector("[data-gallery-rail]");
const galleryStatus = document.querySelector("[data-gallery-status]");
const galleryPrevious = document.querySelector("[data-gallery-prev]");
const galleryNext = document.querySelector("[data-gallery-next]");
const dialog = document.querySelector("[data-photo-viewer]");
const dialogContent = document.querySelector("[data-viewer-content]");
const closeViewer = document.querySelector("[data-viewer-close]");
const previousViewer = document.querySelector("[data-viewer-prev]");
const nextViewer = document.querySelector("[data-viewer-next]");

let videos = [];
let photos = [];
let selectedVideo = 0;
let viewerIndex = 0;
let returnFocus = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
const responsive480 = (source) => source.replace(/-960\.webp$/, "-480.webp");
const picture = (media, sizes, loading = "lazy") => `<picture><source srcset="${escapeHtml(responsive480(media.src960))} 480w, ${escapeHtml(media.src960)} 960w, ${escapeHtml(media.src1920)} ${media.src1920Width ?? 1920}w" sizes="${sizes}" type="image/webp"><img src="${escapeHtml(media.src960)}" width="${media.width}" height="${media.height}" alt="${escapeHtml(media.alt)}" loading="${loading}" decoding="async"></picture>`;

function applyMotion() {
  const elements = [...document.querySelectorAll('[data-motion="reveal"]:not(.is-visible)')];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }), { rootMargin: "0px 0px -8%", threshold: 0.08 });
  elements.forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${Math.min((index % 6) * 55, 220)}ms`);
    observer.observe(element);
  });
}

function initHeroMotion() {
  if (reducedMotion.matches) return;
  const items = [
    document.querySelector(".multimedia-hero__eyebrow"),
    document.querySelector(".multimedia-hero h1"),
    document.querySelector(".multimedia-hero__lead"),
    document.querySelector(".multimedia-hero__summary"),
    document.querySelector(".multimedia-hero .button"),
  ].filter(Boolean);
  items.forEach((element, index) => {
    element.classList.add("multimedia-motion-hero");
    element.style.setProperty("--motion-delay", `${80 + index * 90}ms`);
  });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("motion-started")));
}

function initTopicNavigation() {
  const links = [...document.querySelectorAll("[data-topic-link]")];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${visible.target.id}`));
  }, { rootMargin: "-24% 0px -55%", threshold: [0, 0.2, 0.5] });
  sections.forEach((section) => observer.observe(section));
}

function renderVideo() {
  const video = videos[selectedVideo];
  if (!video || !videoPlayer) return;
  videoPlayer.innerHTML = `
    <div class="video-player__poster" style="--media-position:${escapeHtml(video.poster.focalPoint)}">
      ${picture(video.poster, "(min-width:768px) 54vw, 100vw", "lazy")}
      <div class="video-player__shade" aria-hidden="true"></div>
      <button class="video-player__load" type="button" data-load-video>
        <span class="video-player__play" aria-hidden="true">▶</span>
        <span><strong>Cargar reproductor oficial</strong><small>YouTube · sin reproducción automática</small></span>
      </button>
      <p class="video-player__credit">${escapeHtml(video.posterLabel ?? "Imagen de portada")}: ${escapeHtml(video.poster.credit)}</p>
    </div>`;
  videoList.innerHTML = videos.map((item, index) => `<button class="video-item${index === selectedVideo ? " is-active" : ""}" type="button" data-select-video="${index}" aria-pressed="${index === selectedVideo}"><span class="video-item__number">${String(index + 1).padStart(2, "0")}</span><span><strong>${escapeHtml(item.title)}</strong><small>${[item.author, item.productionYear, item.duration ?? item.category].filter(Boolean).map(escapeHtml).join(" · ")}</small></span><span aria-hidden="true">→</span></button>`).join("");
  videoDocumentation.innerHTML = `<div><p class="eyebrow">Ficha documental</p><h3>${escapeHtml(video.title)}</h3><p>${escapeHtml(video.description)}</p></div><dl><div><dt>Producción</dt><dd>${escapeHtml(video.producer)}</dd></div><div><dt>Plataforma</dt><dd>${escapeHtml(video.platform)} · canal oficial de ${escapeHtml(video.platformChannel)}</dd></div><div><dt>Derechos</dt><dd>${escapeHtml(video.rightsHolder)}</dd></div><div><dt>Reproducción</dt><dd>${escapeHtml(video.embedConditions)}</dd></div></dl><div class="video-documentation__links"><a href="${escapeHtml(video.originalUrl)}" target="_blank" rel="noreferrer">Abrir video original ↗</a><a href="${escapeHtml(video.documentarySourceUrl)}" target="_blank" rel="noreferrer">${escapeHtml(video.documentarySourceLabel ?? "Ficha UNESCO")} ↗</a></div>`;
}

function loadOfficialPlayer() {
  const video = videos[selectedVideo];
  if (!video || !videoPlayer) return;
  const url = new URL(video.embedUrl);
  url.searchParams.set("autoplay", "1");
  videoPlayer.innerHTML = `<iframe class="video-player__iframe" src="${escapeHtml(url.href)}" title="Reproductor oficial: ${escapeHtml(video.title)}" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  videoPlayer.querySelector("iframe")?.focus();
}

function renderInterviews(entries) {
  if (!interviewList) return;
  if (entries.length) {
    interviewList.innerHTML = entries.map((entry) => {
      const canEmbed = entry.embedStatus === "verified-official-player" && /^[A-Za-z0-9_-]{11}$/.test(entry.youtubeId);
      return `
        <article class="interview-record">
          <p class="eyebrow">${escapeHtml(entry.type)} · ${escapeHtml(entry.publishedAt.slice(0, 4))}</p>
          <h3>${escapeHtml(entry.title)}</h3>
          <p class="interview-record__identity"><strong>${escapeHtml(entry.person)}</strong> · ${escapeHtml(entry.role)}</p>
          <p>${escapeHtml(entry.summary)}</p>
          ${canEmbed ? `<div class="interview-record__player" data-interview-player><button class="button button--secondary" type="button" data-interview-video="${entry.youtubeId}"><span aria-hidden="true">▶</span> Reproducir entrevista</button></div>` : ""}
          <a href="${escapeHtml(entry.sourceUrl)}" target="_blank" rel="noreferrer">Abrir en ${escapeHtml(entry.publisher)} <span aria-hidden="true">↗</span></a>
        </article>`;
    }).join("");
  }
  interviewList.setAttribute("aria-busy", "false");
}

function renderGallery() {
  if (!galleryRail) return;
  galleryRail.innerHTML = photos.map((photo, index) => `
    <article class="multimedia-photo" style="--media-position:${escapeHtml(photo.media.focalPoint)}" data-motion="reveal">
      <button type="button" data-open-viewer="${index}" aria-label="Ampliar ${escapeHtml(photo.title)}">
        <span class="multimedia-photo__media">
          ${picture(photo.media, "(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw")}
          <span class="multimedia-photo__veil" aria-hidden="true"></span>
          <span class="multimedia-photo__open" aria-hidden="true">＋</span>
        </span>
        <span class="multimedia-photo__body">
          <span class="multimedia-photo__year">${photo.year}</span>
          <strong>${escapeHtml(photo.title)}</strong>
          <small>${escapeHtml(photo.author)} · ${escapeHtml(photo.license)}</small>
        </span>
      </button>
    </article>`).join("");
  galleryRail.setAttribute("aria-busy", "false");
  galleryStatus.textContent = `${photos.length} fotografías verificadas en la galería destacada`;
  applyMotion();
}

function galleryStep(direction) {
  if (!galleryRail) return;
  const card = galleryRail.querySelector(".multimedia-photo");
  const gap = Number.parseFloat(getComputedStyle(galleryRail).columnGap) || 0;
  const distance = card ? card.getBoundingClientRect().width + gap : galleryRail.clientWidth * 0.8;
  galleryRail.scrollBy({ left: distance * direction, behavior: reducedMotion.matches ? "auto" : "smooth" });
}

function renderViewer() {
  const photo = photos[viewerIndex];
  if (!photo || !dialogContent) return;
  dialogContent.innerHTML = `<div class="multimedia-viewer__layout"><figure class="multimedia-viewer__media">${picture(photo.media, "(min-width:768px) 64vw, 100vw", "eager")}<figcaption>${escapeHtml(photo.credit)}</figcaption></figure><div class="multimedia-viewer__content"><p class="eyebrow">Fotografía ${viewerIndex + 1} de ${photos.length} · ${photo.year}</p><h2 id="multimedia-viewer-title">${escapeHtml(photo.title)}</h2><dl><div><dt>Autoría</dt><dd>${escapeHtml(photo.author)}</dd></div><div><dt>Fuente</dt><dd>${escapeHtml(photo.source)}</dd></div><div><dt>Licencia</dt><dd>${escapeHtml(photo.license)}</dd></div></dl><div class="multimedia-viewer__links"><a class="button button--secondary" href="${escapeHtml(photo.sourceUrl)}" target="_blank" rel="noreferrer">Fuente original ↗</a><a class="button button--outline" href="${escapeHtml(photo.licenseUrl)}" target="_blank" rel="noreferrer">Consultar licencia ↗</a></div></div></div>`;
}

function openViewer(index, trigger) {
  viewerIndex = index;
  returnFocus = trigger;
  renderViewer();
  dialog.showModal();
  document.body.style.overflow = "hidden";
  closeViewer.focus();
}

function moveViewer(direction) {
  if (!photos.length) return;
  viewerIndex = (viewerIndex + direction + photos.length) % photos.length;
  renderViewer();
}

function closePhotoViewer() {
  if (dialog?.open) dialog.close();
}

async function loadMultimedia() {
  try {
    const response = await fetch("../data/multimedia.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    videos = data.videos?.items ?? [];
    photos = data.photography?.items ?? [];
    const requested = new URLSearchParams(location.search).get("video");
    selectedVideo = Math.max(0, videos.findIndex(video => video.id === requested));
    renderVideo();
    renderGallery();
    renderInterviews(data.interviews?.items ?? []);
    const photoIndex = photos.findIndex(photo => photo.id === new URLSearchParams(location.search).get("foto"));
    if (photoIndex >= 0) galleryRail.querySelector(`[data-open-viewer="${photoIndex}"]`)?.scrollIntoView({block:"nearest", inline:"center"});
  } catch (error) {
    if (videoPlayer) videoPlayer.innerHTML = '<div class="multimedia-load-error"><strong>No fue posible cargar el recurso audiovisual.</strong><p>Consulta el registro documental para comprobar su disponibilidad.</p></div>';
    if (galleryRail) galleryRail.setAttribute("aria-busy", "false");
    if (galleryStatus) galleryStatus.textContent = "No fue posible cargar la galería fotográfica.";
    interviewList?.setAttribute("aria-busy", "false");
    console.error("No se pudo cargar Multimedia", error);
  }
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initHeroMotion();
initTopicNavigation();
applyMotion();
loadMultimedia();

videoPlayer?.addEventListener("click", (event) => { if (event.target.closest("[data-load-video]")) loadOfficialPlayer(); });
interviewList?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-interview-video]");
  if (!button) return;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${button.dataset.interviewVideo}?autoplay=1`;
  iframe.title = button.closest("article").querySelector("h3").textContent;
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  button.closest("[data-interview-player]").replaceChildren(iframe);
  iframe.focus();
});
videoList?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-video]");
  if (!button) return;
  selectedVideo = Number(button.dataset.selectVideo);
  renderVideo();
  document.querySelector("#videos").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
  videoPlayer.querySelector("[data-load-video]")?.focus({ preventScroll: true });
});
galleryPrevious?.addEventListener("click", () => galleryStep(-1));
galleryNext?.addEventListener("click", () => galleryStep(1));
galleryRail?.addEventListener("keydown", (event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); galleryStep(event.key === "ArrowLeft" ? -1 : 1); } });
galleryRail?.addEventListener("click", (event) => { const button = event.target.closest("[data-open-viewer]"); if (button) openViewer(Number(button.dataset.openViewer), button); });
closeViewer?.addEventListener("click", closePhotoViewer);
previousViewer?.addEventListener("click", () => moveViewer(-1));
nextViewer?.addEventListener("click", () => moveViewer(1));
dialog?.addEventListener("click", (event) => { if (event.target === dialog) closePhotoViewer(); });
dialog?.addEventListener("close", () => { document.body.style.removeProperty("overflow"); if (returnFocus?.isConnected) returnFocus.focus(); });
dialog?.addEventListener("keydown", (event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); moveViewer(event.key === "ArrowLeft" ? -1 : 1); } });
document.querySelector("[data-focus-gallery]")?.addEventListener("click", () => { document.querySelector("#fotografias")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }); galleryRail?.focus({ preventScroll: true }); });

