const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setStagger = (elements, step = 80, offset = 0) => {
  elements.forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${offset + (index * step)}ms`);
  });
};

export function initMotion() {
  if (reducedMotion.matches) return;

  const root = document.documentElement;
  const heroItems = [
    document.querySelector(".home-hero__eyebrow"),
    document.querySelector(".home-hero__tagline"),
    document.querySelector(".home-hero__summary"),
    document.querySelector(".home-hero__actions"),
  ].filter(Boolean);

  heroItems.forEach((element) => element.classList.add("motion-hero-item"));
  setStagger(heroItems, 90, 80);

  const revealGroups = [
    [...document.querySelectorAll(".home-culture .home-category, .home-features .home-feature, .home-culture [data-motion], .home-gallery [data-motion]")],
    [document.querySelector(".heritage-panel__copy"), document.querySelector(".heritage-panel__media")].filter(Boolean),
    [...document.querySelectorAll(".agenda-panel .panel-heading, .agenda-panel .event-card")],
    [...document.querySelectorAll(".route-panel .panel-heading, .route-panel .map-placeholder")],
  ];

  const revealItems = revealGroups.flat();
  revealGroups.forEach((group) => setStagger(group, 75));
  revealItems.forEach((element) => element.dataset.motion = "reveal");

  root.classList.add("motion-enabled");
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.add("motion-started"));
  });

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: "0px 0px -8%",
    threshold: 0.12,
  });

  revealItems.forEach((element) => observer.observe(element));
}
