const normalizeDance = (name) => name.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
let photoRequest;

export function loadDancePhotos() {
  photoRequest ??= fetch(new URL("../data/danzas.json", import.meta.url))
    .then(response => response.ok ? response.json() : null)
    .then(data => data ? dancePhotosByName(data) : new Map())
    .catch(() => new Map());
  return photoRequest;
}

export function withDocumentedPhotos(data) {
  return (data.documentedInventory ?? []).filter(({ photo }) => photo).map((record) => ({
    ...record,
    sources: record.sourceIds,
    media: {
      ...record.photo.media,
      year: record.photo.year,
      author: record.photo.author,
      license: record.photo.license,
      licenseUrl: record.photo.licenseUrl,
      sourceUrl: record.photo.sourceUrl,
      caption: record.photo.caption,
      contextual: record.photo.contextual
    }
  }));
}

export function dancePhotosByName(data) {
  const entries = [...(data.items ?? []), ...withDocumentedPhotos(data)];
  const photos = new Map(entries.flatMap(({ name, aliases = [], media }) =>
    [name, ...aliases].map(label => [normalizeDance(label), media])));
  for (const [label, name] of [["kullaguada", "kullawada"], ["tinkus", "tinku"]]) {
    if (photos.has(name)) photos.set(label, photos.get(name));
  }
  return photos;
}

export function dancePhotoFor(photos, name) {
  return name ? photos.get(normalizeDance(name)) : undefined;
}

export function photoThumbnail(media) {
  return media.src480 ?? media.src960.replace(/-960\.webp$/, "-480.webp");
}

export function photoSrcset(media) {
  const candidates = [`${photoThumbnail(media)} 480w`];
  if (media.width > 960) candidates.push(`${media.src960} 960w`);
  if (media.width > 480) candidates.push(`${media.src1920} ${media.width}w`);
  return candidates.join(", ");
}

export function fraternityPhotoFor(data, photos, record) {
  const id = record.id ?? `inventario-2017-${record.number}`;
  const profile = data.profiles?.find(candidate => candidate.records.includes(id));
  const exact = data.items?.find(candidate => candidate.id === profile?.visualRecordId);
  if (exact) return { media: exact.media, contextual: false };
  const name = record.name && normalizeDance(record.name);
  const documentedDance = record.dance ?? profile?.dance ?? (name && data.programs?.find(program => program.id === "promesa-2026")?.records
    .find(candidate => normalizeDance(candidate.name) === name)?.dance);
  const media = dancePhotoFor(photos, documentedDance);
  return media ? { media, contextual: true } : undefined;
}
