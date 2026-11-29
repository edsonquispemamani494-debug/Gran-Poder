# Fase 3.2 — Auditoría integral, control de calidad y acabado visual

Fecha: 24 de noviembre de 2026  
Estado: auditoría terminada; publicación bloqueada.

## 1. Dictamen ejecutivo

Las ocho vistas forman un prototipo integrado, consistente y funcional en 1440, 1024 y 390 px. Las correcciones técnicas verificables quedaron aplicadas: contraste, semántica ARIA, estado de error de Vestimenta, centralización de estilos repetidos y entrega de imágenes de 480 px. Las pruebas automatizadas no detectan infracciones axe, enlaces internos defectuosos, imágenes locales rotas, desbordamientos horizontales ni errores de funcionamiento en los recorridos comprobados.

El sitio **no está listo para publicación**. Permanecen incompletos contenidos históricos y culturales, la agenda y ruta oficiales, testimonios y autorizaciones, el logotipo definitivo y la validación exacta contra Figma. Además, un registro fotográfico presenta una licencia ambigua que debe resolverse o retirarse.

## 2. Alcance y evidencia

- Guía Maestra: páginas 3, 5, 6, 7 y 9 revisadas como referencia de paleta, arquitectura, wireframes, dirección visual y estructura técnica.
- Ocho vistas revisadas en 1440, 1024 y 390 px: 24 capturas completas.
- axe-core, pruebas de teclado, comprobaciones DOM, filtros, diálogos, mapa, vídeo, JSON fallido, búsqueda global, enlaces y movimiento reducido.
- Lighthouse móvil local en las ocho vistas.
- Auditoría de 19 registros fotográficos y seis referencias externas.
- Evidencias estructuradas: `docs/fase-3-2-resultados-automatizados.json`, `docs/fase-3-2-lighthouse.json` y `docs/fase-3-2-auditoria-documental.json`.

## 3. Matriz de las ocho vistas

| Vista | Composición y responsive | Función comprobada | Resultado |
|---|---|---|---|
| Inicio | Hero, seis accesos, patrimonio, agenda/recorrido y footer | Menús, buscador, acordeones y enlaces | Conforme como prototipo; LCP móvil aún mejorable |
| Conoce el Gran Poder | Hero, narrativa, línea de tiempo y bloques temáticos | Navegación temática y estados documentales | Conforme; contenidos históricos pendientes |
| Danzas | Hero, rejilla, filtros y ficha modal | 6 registros; filtro deja 1; modal y foco restaurado | Conforme; fichas culturales incompletas |
| Fraternidades | Hero, búsqueda/filtros y fichas | 3 registros; filtro deja 1; modal y foco restaurado | Conforme; no es padrón oficial completo |
| Vestimenta | Hero, galería, fichas y visor | Visor, teclado, Escape y fallo JSON visible | Conforme; información técnica pendiente |
| Recorrido y Agenda | Hero, mapa, antecedentes y agenda | Leaflet listo, zoom activo, 0 rutas y 0 marcadores ficticios, estado vacío | Conforme como prototipo; ruta/agenda oficial pendientes |
| Memoria | Hero, buscador, filtros, archivo y memoria oral | Visor, filtros y restauración de foco | Conforme; testimonios pendientes |
| Multimedia | Hero, selector foto/vídeo, galería y reproductor | Visor; iframe oficial bajo demanda, sin autoplay | Conforme; derechos deben revisarse para entorno final |

## 4. Resultados visuales

La familia tipográfica, paleta, escala editorial, botones, tarjetas, header y footer se mantienen coherentes. No se detectaron solapamientos, desbordamientos ni espacios vacíos anómalos después de completar las apariciones. Los estados pendientes se integran sin presentar datos inventados.

Diferencias justificadas frente a la Guía:

- Las imágenes conceptuales se reemplazan por material documental con metadatos, no por recortes del PDF.
- El identificador “GP” sigue marcado como temporal.
- Los módulos sin datos verificados muestran estados pendientes; no se fabricaron cronologías, rutas, agenda o testimonios.
- La coincidencia de medidas es provisional porque no existe el archivo Figma original.

Capturas: `../../GranPoderWeb-Archivo/output/screenshots/fase-3-2-{vista}-{1440|1024|390}.png` para `inicio`, `gran-poder`, `danzas`, `fraternidades`, `vestimenta`, `recorrido`, `memoria` y `multimedia`.

## 5. Resultados funcionales

- Enlaces internos incorrectos: 0.
- Buscador global: 27 registros, ninguno ausente; consulta positiva con 3 resultados, flechas funcionales, estado sin resultados y restauración del foco.
- Danzas: 6 tarjetas; filtro probado, ficha y restauración de foco correctos.
- Fraternidades: 3 tarjetas; búsqueda/filtro, ficha y foco correctos.
- Visores de Vestimenta, Memoria y Multimedia: apertura, teclado, Escape y foco correctos.
- Recorrido: Leaflet activo; zoom funcional; ninguna ruta ni marcador sin datos verificados; agenda vacía correcta.
- Multimedia: reproductor oficial `youtube-nocookie.com` creado bajo demanda, sin autoplay.
- Se forzó el fallo de cada JSON dinámico; las seis vistas muestran un estado legible y no producen error de página.
- `prefers-reduced-motion`: animaciones de aparición no ocultan contenido y el desplazamiento suave queda desactivado.

## 6. Accesibilidad

axe-core reportó 0 infracciones en 24 escenarios y Lighthouse 100/100 en las ocho vistas. No se detectaron imágenes sin alternativa, saltos de encabezado, IDs duplicados, áreas táctiles pequeñas ni foco invisible en el recorrido probado. Las verificaciones de contraste sobre imágenes quedaron como revisión humana; se corrigieron los tres casos medibles que no alcanzaban AA.

No se realizó prueba con lector de pantalla real ni con usuarios. El detalle está en `docs/fase-3-2-accesibilidad.md`; el resultado no equivale a una certificación WCAG.

## 7. Rendimiento

Las puntuaciones Lighthouse están entre 79 y 89; Accessibility 100, Best Practices 96 y CLS 0 en todas las vistas. La optimización más visible fue Inicio: 66 → 79, 1.033 KB → 461 KB y LCP 7,06 s → 3,68 s. Se añadieron 19 recursos WebP de 480 px y se ampliaron los `srcset`.

El SEO 63 es esperado mientras todas las páginas mantengan `noindex, nofollow`. Véase `docs/fase-3-2-rendimiento.md`.

## 8. Auditoría documental y de derechos

- 19 fotografías registradas; fuente, autor, licencia y archivos locales presentes.
- 18 registros concuerdan con los metadatos consultados.
- `imagen-senor-gran-poder-2010` queda bloqueado: la fuente exhibe referencias CC BY 3.0 y CC BY-SA 3.0 incompatibles entre sí.
- Las referencias UNESCO, GAMLP 2025/2026 y OpenStreetMap respondieron correctamente. La referencia AMUN 2024 falló en la comprobación automática de transporte, pero se verificó manualmente en su página original.
- Todos los archivos documentales conservan `publication.allowed: false` y las ocho páginas conservan `noindex, nofollow`.

No se usó la existencia de una imagen como validación de afirmaciones culturales asociadas.

## 9. Archivos modificados o creados en esta fase

### Código y datos

- HTML: `index.html`, `pages/gran-poder.html`, `pages/danzas.html`, `pages/fraternidades.html`, `pages/vestimenta.html`, `pages/recorrido.html`, `pages/memoria.html`, `pages/multimedia.html`.
- CSS: `css/components.css`, `css/home.css`, `css/gran-poder.css`, `css/danzas.css`, `css/fraternidades.css`, `css/vestimenta.css`, `css/recorrido.css`, `css/memoria.css`.
- JavaScript: `js/danzas.js`, `js/fraternidades.js`, `js/vestimenta.js`, `js/memoria.js`, `js/multimedia.js`.
- Datos: `data/photo-credits.json`, `data/gran-poder.json`.
- Imágenes: 19 variantes de 480 px:
  - `assets/images/gran-poder/{bailarin-morenada-gran-poder-2014,banda-gran-poder-2017,caporales-gran-poder-2017,cholas-gran-poder-2014,gran-poder-2011,imagen-senor-gran-poder-2010,mercado-fiesta-gran-poder-2011,morenada-gran-poder-2014,mujeres-percusionistas-gran-poder-2023,platilleros-gran-poder-2023,trajes-caporal-gran-poder-2023}-480.webp`.
  - `assets/images/danzas/{diablada-eucaliptus-gran-poder-2015,kullawada-gran-poder-2017,llamerada-gran-poder-2017,tinku-gran-poder-2024}-480.webp`.
  - `assets/images/vestimenta/{capa-inca-gran-poder-2023,detalle-bordado-moreno-gran-poder-2023,mascara-verde-gran-poder-2014,perlas-traje-moreno-gran-poder-2023}-480.webp`.

### Evidencia y documentación

- Este informe y las matrices `fase-3-2-matriz-errores.md`, `fase-3-2-pendientes-documentales.md`, `fase-3-2-accesibilidad.md`, `fase-3-2-rendimiento.md`.
- Resultados JSON de automatización, Lighthouse y auditoría documental.
- 24 capturas en `../../GranPoderWeb-Archivo/output/screenshots/` y ocho informes crudos en `../../GranPoderWeb-Archivo/output/auditoria/lighthouse/`.
- `README.md` actualizado al estado de la Fase 3.2.

## 10. Dictamen de preparación

| Dimensión | Dictamen | Motivo |
|---|---|---|
| Técnica | Apta como prototipo controlado | Navegación, funciones, errores y responsive probados; quedan tareas de servidor y fuentes para producción |
| Visual | Apta provisionalmente | Coherente y estable; falta Figma y logotipo definitivo para cierre exacto |
| Documental | No apta | Historia, fichas culturales, padrón, ruta, agenda y testimonios incompletos |
| Legal y derechos | No apta | Una licencia ambigua y autorizaciones/consentimientos pendientes |
| General para publicación | **NO APTA** | La calidad técnica no autoriza publicar contenidos y derechos incompletos |

El bloqueo `publication.allowed: false` debe mantenerse hasta cerrar la matriz documental y realizar una revisión legal/editorial final.
