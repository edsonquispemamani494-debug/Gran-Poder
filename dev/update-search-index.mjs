import { readFile, writeFile } from "node:fs/promises";

const load = async file => JSON.parse(await readFile(new URL(`../data/${file}.json`,import.meta.url),"utf8"));
const [index, dances, fraternities, routes, memory, multimedia] = await Promise.all(
  ["search-index","danzas","fraternidades","recorrido-agenda","memoria","multimedia"].map(load)
);
const entry = (id,title,section,type,url,summary,keywords=[]) => ({
  id:`generated-${id}`,title,section,type,url,summary,keywords:keywords.map(String)
});
const replaced = new Set(["agenda-2023","video-unesco"]);
const current = index.items.filter(item => !item.id.startsWith("generated-") && !item.id.startsWith("memory-") && !replaced.has(item.id));
current.find(item => item.id === "page-fraternidades").summary = "Programas históricos de 2026, selección fotográfica e inventario de 69 colectividades de 2017.";
current.find(item => item.id === "page-recorrido").summary = "Mapa histórico de 2026, itinerarios por edición y archivo de actividades.";
for (const item of current.filter(item => item.id.startsWith("dance-"))) {
  item.url = `pages/danzas.html#danza-${item.id.slice(6)}`;
}
const generated = [
  entry("santuario","Santuario del Señor Jesús del Gran Poder","Historia","Lugar de culto","pages/gran-poder.html#iglesia","En la calle Antonio Gallardo, zona Gran Poder.",["iglesia","templo","725"]),
  entry("bordadores","Bordado y proceso artesanal","Vestimenta","Documentación","pages/vestimenta.html#bordado","Materiales, técnicas, talleres y máscaras de la festividad.",["Creaciones Colonial","Creaciones Nico","atuendo"]),
  entry("stege","Colección Stege sobre el Gran Poder","Memoria","Referencia de archivo","pages/memoria.html#antes-ahora","Fotografías y diapositivas conservadas por la Fundación Flavio Machicado Viscarra.",["caporales","platería","archivo histórico"]),
  ...dances.documentedInventory.map(item => entry(`danza-${item.id}`,item.name,"Danzas","Ficha documental",`pages/danzas.html#registro-${item.id}`,item.summary,item.aliases)),
  ...fraternities.programs.flatMap(program => program.records.map(item => entry(
    item.id,item.name,"Fraternidades",program.provisional ? "Transcripción secundaria" : "Rol histórico",
    `pages/fraternidades.html?programa=${program.id}#registro-${item.id}`,
    `${program.label} · ${item.dance} · posición ${item.order}${item.time ? ` · ${item.time} h` : ""}.`,
    [item.dance,program.edition,program.label]
  ))),
  ...fraternities.officialInventory.items.map(item => entry(
    `inventario-2017-${item.number}`,item.name,"Fraternidades","Inventario histórico",
    `pages/fraternidades.html#inventario-2017-${item.number}`,
    "Fraternidad registrada en el inventario estatal de 2017.",[item.code,2017]
  )),
  ...routes.historicalRoutes.map(item => entry(`ruta-${item.edition}`,`Recorrido del Gran Poder ${item.edition}`,"Recorrido y Agenda","Itinerario histórico",`pages/recorrido.html?mapa=${item.edition}#recorrido`,`${item.start} a ${item.finish}.`,item.itinerary)),
  ...routes.historicalActivities.map(item => entry(item.id,item.name,"Recorrido y Agenda","Actividad histórica",`pages/recorrido.html?edicion=${item.edition}#actividad-${item.id}`,item.description,[item.edition,item.type,item.place])),
  ...memory.archive.photos.map(item => entry(`foto-${item.id}`,item.title,"Memoria","Fotografía",`pages/memoria.html?foto=${item.id}#archivo`,item.caption,[item.author,item.year,item.license])),
  ...multimedia.videos.items.filter(item => item.embedStatus==="verified-official-player").map(item => entry(
    `video-${item.id}`,item.title,"Multimedia","Video institucional",`pages/multimedia.html?video=${item.id}#videos`,item.description,[item.author,item.productionYear]
  ))
];
index.items = [...current,...generated];
index.generatedAt = new Date().toISOString().slice(0,10);
await writeFile(new URL("../data/search-index.json",import.meta.url), JSON.stringify(index,null,2)+"\n");
console.log(`${index.items.length} entradas de búsqueda.`);
