import { initMobileMenu } from "../navigation.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setStagger = (elements, step = 80, offset = 0) => {
  elements.forEach((element, index) => {
    element.style.setProperty("--motion-delay", `${offset + (index * step)}ms`);
  });
};

function initPageMotion() {
  if (reducedMotion.matches) return;

  const root = document.documentElement;
  const heroItems = [
    document.querySelector(".gp-hero__eyebrow"),
    document.querySelector(".gp-hero h1"),
    document.querySelector(".gp-hero__lead"),
    document.querySelector(".gp-hero__status"),
    document.querySelector(".gp-hero__media"),
  ].filter(Boolean);
  const revealItems = [...document.querySelectorAll('[data-motion="reveal"]')];

  heroItems.forEach((element) => element.classList.add("gp-motion-hero"));
  setStagger(heroItems, 95, 70);

  document.querySelectorAll(".history-timeline, .gp-story-grid").forEach((group) => {
    setStagger([...group.querySelectorAll(':scope > [data-motion="reveal"]')], 75);
  });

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
  }, { rootMargin: "0px 0px -8%", threshold: 0.12 });

  revealItems.forEach((element) => observer.observe(element));
}

function initSectionNavigation() {
  const nav = document.querySelector("[data-section-nav]");
  const sections = [...document.querySelectorAll("[data-page-section]")];
  if (!nav || !sections.length) return;

  const scroller = nav.querySelector(".gp-section-nav__scroller");
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  let activeId = null;
  let ticking = false;

  const activate = (id) => {
    if (id === activeId) return;
    activeId = id;

    links.forEach((link) => {
      const active = link.hash === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        if (scroller && scroller.scrollWidth > scroller.clientWidth) {
          const left = link.offsetLeft - ((scroller.clientWidth - link.offsetWidth) / 2);
          scroller.scrollTo({ left, behavior: reducedMotion.matches ? "auto" : "smooth" });
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateFromScroll = () => {
    const readingLine = nav.getBoundingClientRect().bottom + Math.min(220, window.innerHeight * 0.24);
    const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= readingLine) || sections[0];
    activate(current.id);
    ticking = false;
  };

  const scheduleUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateFromScroll);
  };

  const hashId = location.hash.slice(1);
  activate(sections.some((section) => section.id === hashId) ? hashId : sections[0].id);
  links.forEach((link) => link.addEventListener("click", () => activate(link.hash.slice(1))));
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  scheduleUpdate();
}

document.documentElement.classList.add("has-js");
initMobileMenu();
initPageMotion();
initSectionNavigation();
