import { initMobileMenu } from "./navigation.js";
import { initResponsiveDisclosures } from "./responsive-disclosures.js";
import { initMotion } from "./motion.js";
import { initNextEdition } from "./next-edition.js";

document.documentElement.classList.add("has-js");
initMobileMenu();
initResponsiveDisclosures();
initMotion();
initNextEdition();
