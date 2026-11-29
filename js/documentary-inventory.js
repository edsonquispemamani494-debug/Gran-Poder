import { fraternityPhotoFor, loadDancePhotos, photoThumbnail } from "./dance-photos.js";

const normalize = (text = "") => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const query = (section, name) => section.querySelector(`[data-documentary-${name}]`);
const options = (select, values) => select.replaceChildren(...values.map(([label, value]) => new Option(label, value)));
const element = (tag, text) => Object.assign(document.createElement(tag), {textContent: text});

function createRecord(record, sources, program, visual) {
  const item = document.createElement("li");
  item.id = `registro-${record.id}`;
  const details = document.createElement("details");
  const label = record.order ? `${record.order}. ${record.name}` : record.name;
  const summary = element("summary", label);
  if (visual) {
    const image = Object.assign(document.createElement("img"), {
      className: "archive-photo-thumb", src: photoThumbnail(visual.media),
      alt: "", width: 64, height: 64, loading: "lazy", decoding: "async"
    });
    const title = element("span", label);
    if (visual.contextual) title.append(element("small", "Foto de la danza"));
    summary.classList.add("archive-summary--photo");
    summary.replaceChildren(image, title);
  }
  if (program) {
    summary.setAttribute("aria-haspopup", "dialog");
    summary.addEventListener("click", (event) => {
      const handled = !summary.dispatchEvent(new CustomEvent("fraternity:open-profile", {
        detail: { record, program, trigger: summary }, bubbles: true, cancelable: true
      }));
      if (handled) event.preventDefault();
    });
  }
  details.append(summary);
  if (record.dance) details.append(element("p", record.time ? `${record.dance} · ${record.time} h · ${program?.provisional ? "Horario transcrito" : "Horario programado"}` : record.dance));
  if (record.summary) details.append(element("p", record.summary));
  if (record.photo) {
    const {media, caption: description, credit, sourceUrl, licenseUrl, license} = record.photo;
    const figure = document.createElement("figure");
    const image = Object.assign(document.createElement("img"), {
      src:media.src960, width:media.width, height:media.height, alt:media.alt, loading:"lazy", decoding:"async"
    });
    const photoLink = element("a", "Fuente fotográfica");
    photoLink.href = sourceUrl;
    const licenseLink = element("a", license);
    licenseLink.href = licenseUrl;
    const caption = element("figcaption", description ? `${description} ${credit}` : credit);
    caption.append(document.createElement("br"), photoLink, " · ", licenseLink);
    figure.append(image, caption);
    details.append(figure);
  }
  for (const id of record.sourceIds) {
    const source = sources.get(id);
    if (!source) continue;
    const sourceLink = element("a", `${source.institution} · ${source.title}`);
    sourceLink.href = source.url;
    details.append(sourceLink, document.createElement("br"));
  }
  item.append(details);
  return item;
}

async function initInventory(section) {
  const status = query(section, "status");
  try {
    const response = await fetch(new URL(`../data/${section.dataset.documentaryInventory}.json`, import.meta.url));
    if (!response.ok) throw new Error("Inventario no disponible");
    const data = await response.json();
    const sources = new Map([...(data.sources ?? []), ...(data.inventorySources ?? [])].map(source => [source.id, source]));
    const search = query(section, "search");
    const edition = query(section, "edition");
    const dancePhotos = edition ? await loadDancePhotos() : null;
    const category = query(section, "category");
    const order = query(section, "order");
    const more = query(section, "more");
    const note = query(section, "note");
    const list = query(section, "results");
    const pageSize = 12;
    let limit = more ? pageSize : Infinity;
    const getEdition = () => data.programs?.find(program => program.id === edition.value);
    const getRecords = () => getEdition()?.records ?? data.documentedInventory;
    const setCategories = () => {
      const dances = [...new Set(getRecords().map(record => record.dance))].sort((a, b) => a.localeCompare(b, "es"));
      options(category, [["Todas", ""], ...dances.map(dance => [dance, dance])]);
      note.textContent = getEdition().note;
    };

    const render = (nextFocus = null) => {
      const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let records = getRecords().filter(record => {
        const fields = [record.name, record.dance, ...(record.aliases ?? [])].join(" ");
        return (!category?.value || category.value === record.dance) && terms.every(term => normalize(fields).includes(term));
      });
      if (order?.value === "name") records = records.sort((a, b) => a.name.localeCompare(b.name, "es"));
      status.textContent = records.length
        ? `${records.length} ${records.length === 1 ? "registro" : "registros"}${records.length > limit ? ` · ${limit} visibles` : ""}`
        : "Sin coincidencias. Prueba con otro nombre o cambia los filtros.";
      const program = getEdition();
      list.replaceChildren(...records.slice(0, limit).map(record => {
        const visual = program ? fraternityPhotoFor(data, dancePhotos, record)
          : record.photo && { media: record.photo.media };
        return createRecord(record, sources, program, visual);
      }));
      if (more) more.hidden = records.length <= limit;
      if (nextFocus !== null) list.children[nextFocus]?.querySelector("summary")?.focus();
    };

    const update = () => {
      if (more) limit = pageSize;
      render();
    };
    if (edition) {
      options(edition, data.programs.map(program => [program.label, program.id]));
      const requested = new URLSearchParams(location.search).get("programa");
      if (data.programs.some(program => program.id === requested)) edition.value = requested;
      setCategories();
      edition.addEventListener("change", () => {
        setCategories();
        update();
      });
    }
    search.addEventListener("input", update);
    category?.addEventListener("change", update);
    order?.addEventListener("change", update);
    more?.addEventListener("click", () => {
      const previous = limit;
      limit += pageSize;
      render(previous);
    });
    render();
    const revealDestination = () => {
      const id = location.hash.slice(1);
      const program = data.programs?.find(item => item.records.some(record => `registro-${record.id}` === id));
      if (program && program.id !== edition.value) {
        edition.value = program.id;
        setCategories();
      }
      const destination = getRecords().findIndex(record => `registro-${record.id}` === id);
      if (destination < 0) return;
      search.value = "";
      if (category) category.value = "";
      if (order) order.value = "entry";
      limit = Math.max(limit,destination + 1);
      render();
      const target = document.getElementById(id);
      target.querySelector("details").open = true;
      requestAnimationFrame(() => {
        target.scrollIntoView();
        target.querySelector("summary").focus({preventScroll:true});
      });
    };
    revealDestination();
    window.addEventListener("hashchange",revealDestination);
  } catch {
    status.textContent = "No se pudo cargar el inventario. Vuelve a intentar desde el servidor local.";
  }
}

document.querySelectorAll("[data-documentary-inventory]").forEach(initInventory);

