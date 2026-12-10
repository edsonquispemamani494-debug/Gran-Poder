const sheetWidth = 1536;
const sheetHeight = 1024;
let initialized = false;

// Rectangles in the original PNG: left, top, width, height, and light surface only.
const crops = [
  [48, 60, 350, 345], [405, 39, 352, 363], [777, 92, 323, 283], [1134, 92, 375, 268],
  [39, 414, 295, 281], [345, 418, 432, 259], [767, 444, 409, 211, true], [1168, 448, 353, 206],
  [27, 755, 423, 217], [459, 692, 293, 293], [760, 706, 370, 282], [1116, 730, 405, 216]
];

export function initWeaveMotifs() {
  if (initialized) return;
  initialized = true;
  const available = [...crops];
  const ornaments = [...document.querySelectorAll(
    "[data-site-header], .next-edition__panel .eyebrow, .home-culture, .home-gallery, .home-paper .home-hero__inner"
  )];

  for (const section of document.querySelectorAll("main section:is([aria-labelledby], [aria-label]), .site-footer")) {
    if (section.closest(".home-hero, .editorial-hero, .next-edition, .home-culture, .home-gallery")) continue;
    const ornament = document.createElement("span");
    ornament.className = "weave-section__motif";
    ornament.setAttribute("aria-hidden", "true");
    section.classList.add("weave-section");
    section.append(ornament);
    ornaments.push(ornament);
  }

  for (const element of ornaments) {
    const lightSurface = element.matches(".eyebrow, .home-paper .home-hero__inner");
    const eligible = available.filter(([, , , , lightOnly]) => lightSurface || !lightOnly);
    const crop = eligible[Math.floor(Math.random() * eligible.length)];
    available.splice(available.indexOf(crop), 1);
    const [left, top, width, height] = crop;
    element.style.setProperty("--weave-aspect", `${width} / ${height}`);
    element.style.setProperty("--weave-size", `${sheetWidth / width * 100}% ${sheetHeight / height * 100}%`);
    element.style.setProperty("--weave-position", `${left / (sheetWidth - width) * 100}% ${top / (sheetHeight - height) * 100}%`);
  }
}
