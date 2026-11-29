import { dateOnlyEdition } from "./edition-date.js";

const preciseDate = new Intl.DateTimeFormat("es-BO", {
  dateStyle: "long", timeStyle: "short", timeZone: "America/La_Paz"
});

function startCountdown(section, target, onFinish) {
  const digits = section.querySelector("[data-edition-digits]");
  const units = { days: 86400, hours: 3600, minutes: 60, seconds: 1 };
  const fields = [...digits.querySelectorAll("[data-edition-unit]")];

  function tick() {
    const milliseconds = target - Date.now();
    if (milliseconds <= 0) {
      digits.hidden = true;
      onFinish();
      return;
    }
    let seconds = Math.ceil(milliseconds / 1000);
    for (const field of fields) {
      const unit = units[field.dataset.editionUnit];
      const value = String(Math.floor(seconds / unit)).padStart(2, "0");
      if (field.textContent !== value) field.textContent = value;
      seconds %= unit;
    }
    digits.hidden = false;
    window.setTimeout(tick, milliseconds % 1000 || 1000);
  }

  tick();
}

export async function initNextEdition() {
  const section = document.querySelector("[data-next-edition]");
  if (!section) return;

  try {
    const response = await fetch(new URL("../data/recorrido-agenda.json", import.meta.url));
    if (!response.ok) return;
    const data = await response.json();
    const edition = data.nextEdition;
    if (!Number.isInteger(edition?.edition)) return;

    const title = section.querySelector("[data-edition-title]");
    const status = section.querySelector("[data-edition-status]");
    const link = section.querySelector("[data-edition-source]");
    const note = section.querySelector("[data-edition-calendar]");
    title.textContent = `Entrada ${edition.edition}`;
    const announced = dateOnlyEdition(data);
    const exact = edition.status === "verified-official" &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(edition.startsAt ?? "");
    const target = announced?.startOfDay ?? (exact ? Date.parse(edition.startsAt) : NaN);
    const source = announced?.source ?? data.sources?.find(({ id }) => id === edition.sourceId);
    if (!Number.isFinite(target) || !source?.url.startsWith("https://")) {
      status.textContent = "Fecha oficial por confirmar.";
      return;
    }

    const label = announced?.label ?? preciseDate.format(target);
    const time = document.createElement("time");
    time.dateTime = announced ? edition.date : edition.startsAt;
    time.textContent = label;
    status.replaceChildren(time, announced ? " · Hora de inicio por confirmar." : "");
    link.href = source.url;
    link.textContent = announced ? "Ver anuncio de la fecha" : "Consultar anuncio oficial";
    link.hidden = false;

    if (announced) {
      note.textContent = "Cuenta hasta el inicio del día en La Paz.";
      note.hidden = false;
    }
    startCountdown(section, target, () => {
      note.textContent = announced && dateOnlyEdition(data).days === 0
        ? "Hoy es la fecha anunciada para la Entrada."
        : "La cuenta regresiva ha terminado.";
      note.hidden = false;
    });
  } catch {
    // Mantiene la fecha de respaldo cuando faltan los datos.
  }
}
