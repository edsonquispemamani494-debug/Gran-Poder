const localDate = new Intl.DateTimeFormat("en-CA", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/La_Paz"
});
const dateLabel = new Intl.DateTimeFormat("es-BO", { dateStyle: "long", timeZone: "America/La_Paz" });
const localOffset = new Intl.DateTimeFormat("en", {
  timeZone: "America/La_Paz", timeZoneName: "longOffset"
});
const dayMs = 86400000;

export function dateOnlyEdition(data, now = new Date()) {
  const edition = data.nextEdition;
  if (edition?.status !== "announced-date" || !/^\d{4}-\d{2}-\d{2}$/.test(edition.date ?? "")) return null;
  const date = new Date(edition.date + "T12:00:00Z");
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== edition.date) return null;
  const source = data.sources.find(({ id }) => id === edition.sourceId);
  if (!source?.url.startsWith("https://")) return null;
  const { year, month, day } = Object.fromEntries(localDate.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = `${year}-${month}-${day}`;
  const days = Math.round((Date.parse(edition.date) - Date.parse(today)) / dayMs);
  const offset = localOffset.formatToParts(date).find(part => part.type === "timeZoneName").value.replace("GMT", "");
  const startOfDay = Date.parse(`${edition.date}T00:00:00${offset || "Z"}`);
  return { label: dateLabel.format(date), days, startOfDay, source };
}
