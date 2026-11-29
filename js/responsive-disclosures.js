export function initResponsiveDisclosures() {
  const disclosures = [...document.querySelectorAll("[data-mobile-disclosure]")];
  if (!disclosures.length) return;

  const mobileQuery = window.matchMedia("(max-width: 767px)");

  const sync = ({ matches: isMobile }) => {
    disclosures.forEach((disclosure) => {
      disclosure.open = !isMobile;
    });
  };

  sync(mobileQuery);
  mobileQuery.addEventListener("change", sync);
}
