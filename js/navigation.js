import { initWeaveMotifs } from "./weave-motifs.js";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

let globalSearchInitialized = false;

function initStickyHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initGlobalSearch() {
  if (globalSearchInitialized) return;
  const triggers = [...document.querySelectorAll(".search-button")];
  if (!triggers.length) return;
  globalSearchInitialized = true;

  const siteRoot = new URL("../", import.meta.url);
  const indexUrl = new URL("data/search-index.json", siteRoot);
  const dialog = document.createElement("dialog");
  dialog.className = "global-search";
  dialog.setAttribute("aria-labelledby", "global-search-title");
  dialog.innerHTML = `
    <div class="global-search__panel">
      <header class="global-search__header">
        <div><p class="eyebrow">Buscar en las ocho vistas</p><h2 id="global-search-title">Buscador global</h2></div>
        <button class="icon-button global-search__close" type="button" aria-label="Cerrar buscador" data-global-search-close>×</button>
      </header>
      <label class="global-search__field" for="global-search-input"><span aria-hidden="true">⌕</span><input id="global-search-input" type="search" autocomplete="off" placeholder="Buscar danzas, fotografías, secciones…" aria-controls="global-search-results" aria-describedby="global-search-help"></label>
      <p class="global-search__help" id="global-search-help">Los resultados indican el tipo de registro documental. Usa ↑ y ↓ para recorrerlos.</p>
      <div class="global-search__status" role="status" aria-live="polite" data-global-search-status>Escribe para iniciar la búsqueda.</div>
      <ul class="global-search__results" id="global-search-results" data-global-search-results></ul>
    </div>`;
  document.body.append(dialog);

  const input = dialog.querySelector("input");
  const results = dialog.querySelector("[data-global-search-results]");
  const status = dialog.querySelector("[data-global-search-status]");
  const closeButton = dialog.querySelector("[data-global-search-close]");
  let items = [];
  let returnFocus = null;

  const normalize = (value = "") => String(value).normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("es").replace(/['’‘]/g, "").replace(/[^\p{Letter}\p{Number}]+/gu, " ").trim();
  const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));

  const render = () => {
    const query = normalize(input.value.trim());
    if (!query) {
      results.innerHTML = "";
      status.textContent = "Escribe para iniciar la búsqueda.";
      return;
    }

    const terms = query.split(" ");
    const matches = items.map((item) => {
      const title = normalize(item.title);
      const haystack = normalize([item.title, item.section, item.type, item.summary, ...(item.keywords ?? [])].join(" "));
      if (!terms.every(term => haystack.includes(term))) return null;
      const score = title === query ? 0 : title.startsWith(query) ? 1 : title.includes(query) ? 2
        : terms.every(term => title.includes(term)) ? 3 : 4;
      return { item, score };
    }).filter(Boolean).sort((a, b) => a.score - b.score || a.item.title.localeCompare(b.item.title, "es")).slice(0, 12);

    if (!matches.length) {
      results.innerHTML = '<li class="global-search__empty"><strong>Sin resultados</strong><span>Prueba con otra palabra o consulta las secciones principales.</span></li>';
      status.textContent = `No se encontraron resultados para “${input.value.trim()}”.`;
      return;
    }

    results.innerHTML = matches.map(({ item }) => {
      const href = new URL(item.url, siteRoot).href;
      return `<li><a class="global-search__result" href="${escapeHtml(href)}"><span class="global-search__meta"><span>${escapeHtml(item.section)}</span><small>${escapeHtml(item.type)}</small></span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.summary)}</p><span class="global-search__arrow" aria-hidden="true">→</span></a></li>`;
    }).join("");
    status.textContent = `${matches.length} ${matches.length === 1 ? "resultado" : "resultados"} para “${input.value.trim()}”.`;
  };

  const openSearch = (trigger) => {
    returnFocus = trigger;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input.focus());
  };

  triggers.forEach((trigger) => {
    trigger.disabled = false;
    trigger.removeAttribute("aria-describedby");
    trigger.setAttribute("aria-label", "Abrir buscador global");
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSearch(trigger);
    });
  });

  input.addEventListener("input", render);
  input.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") return;
    const firstResult = results.querySelector("a");
    if (firstResult) { event.preventDefault(); firstResult.focus(); }
  });
  results.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    const links = [...results.querySelectorAll("a")];
    const current = links.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const next = event.key === "ArrowDown" ? (current + 1) % links.length : (current - 1 + links.length) % links.length;
    links[next].focus();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    dialog.close();
  }, { capture: true });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    document.body.style.removeProperty("overflow");
    input.value = "";
    render();
    if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus();
  });

  fetch(indexUrl).then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }).then((data) => {
    items = data.items ?? [];
  }).catch((error) => {
    status.textContent = "El índice de búsqueda no está disponible.";
    console.error("No se pudo cargar el índice global", error);
  });
}

export function initMobileMenu() {
  initWeaveMotifs();
  initStickyHeader();
  initGlobalSearch();
  const menu = document.querySelector("[data-mobile-menu]");
  const openButton = document.querySelector("[data-menu-open]");
  const closeButton = document.querySelector("[data-menu-close]");

  if (!menu || !openButton || !closeButton) return;

  const panel = menu.querySelector(".mobile-menu__panel");
  const inertTargets = [...document.querySelectorAll("body > .skip-link, body > .site-header, body > main, body > .site-footer")];
  let previousFocus = null;
  let closeTimer = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const setPageInert = (value) => {
    inertTargets.forEach((element) => {
      element.inert = value;
      if (value) element.setAttribute("aria-hidden", "true");
      else element.removeAttribute("aria-hidden");
    });
  };

  const closeMenu = ({ restoreFocus = true } = {}) => {
    if (menu.hidden) return;
    window.clearTimeout(closeTimer);
    menu.classList.remove("is-open");
    openButton.setAttribute("aria-expanded", "false");
    document.body.style.removeProperty("overflow");
    document.documentElement.classList.remove("menu-open");

    const finishClose = () => {
      menu.hidden = true;
      setPageInert(false);
      if (restoreFocus && previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };

    if (reducedMotion.matches) finishClose();
    else closeTimer = window.setTimeout(finishClose, 380);
  };

  const openMenu = () => {
    if (!menu.hidden) return;
    previousFocus = document.activeElement;
    window.clearTimeout(closeTimer);
    menu.hidden = false;
    openButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("menu-open");
    setPageInert(true);
    window.requestAnimationFrame(() => {
      menu.classList.add("is-open");
      closeButton.focus();
    });
  };

  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);

  menu.addEventListener("click", (event) => {
    if (event.target === menu) closeMenu();
    else if (event.target.closest("a")) closeMenu({ restoreFocus: false });
  });

  document.addEventListener("keydown", (event) => {
    if (menu.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = [...panel.querySelectorAll(focusableSelector)];
    const first = focusable[0];
    const last = focusable.at(-1);

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 1200px)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches && !menu.hidden) {
      closeMenu({ restoreFocus: false });
      document.querySelector(".brand")?.focus();
    }
  });
}
