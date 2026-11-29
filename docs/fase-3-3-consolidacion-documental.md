# Fase 3.3 · Consolidación documental

Revisión del 24 y 25 de noviembre de 2026. Prototipo local para aprobación editorial.

## Matriz de incorporación y comparación

| Vista | Antes | Después | Fuente |
|---|---|---|---|
| Inicio | Síntesis general y acceso al mapa deshabilitado | Síntesis patrimonial de 2019, fotografía licenciada en Memoria y enlace operativo a Recorrido | [Ficha UNESCO](https://ich.unesco.org/es/RL/la-fiesta-de-la-santisima-trinidad-del-senor-jesus-del-gran-poder-en-la-ciudad-de-la-paz-01389) |
| Conoce el Gran Poder | Cronología vacía y textos provisionales | Cuatro bloques cronológicos, reconocimientos de 1995, 2002 y 2019, contexto sobre fe, Promesa y Santuario | [ACFGP](https://ich.unesco.org/doc/src/38112.pdf), [decisión UNESCO](https://ich.unesco.org/en/Decisions/14.COM/10.b.5), [cronología municipal](https://lapaz.bo/agendajiwaki/gran-poder-unesco/), [reseña municipal](https://lapaz.bo/documental-del-gran-poder-muestra-historia-la-fe-y-devocion-que-moviliza-a-bailarines/) |
| Danzas | Seis tarjetas con evidencia fotográfica | Seis fichas con participación documentada, fuentes enlazadas y detalles culturales según disponibilidad | [Turismo GAMLP](https://lapaz.bo/turismo/gran-poder/), [expediente UNESCO](https://ich.unesco.org/es/RL/la-fiesta-de-la-santisima-trinidad-del-senor-jesus-del-gran-poder-en-la-ciudad-de-la-paz-01389) |
| Fraternidades | Tres fichas visuales | Selección fotográfica e inventario histórico buscable de 69 nombres de consulta y códigos de 2017 | [Inventarios nacionales](https://ich.unesco.org/doc/src/41790.pdf) |
| Vestimenta y Bordado | Tres bloques sobre bordado | Seis bloques con máscaras de yeso, cambios del oficio y tiempos de elaboración atribuidos al artesano entrevistado | [Fiesta y Poder](https://www.fundacionculturalbcb.gob.bo/documentos/fiesta-y-poder/fiesta-y-poder.pdf) |
| Recorrido y Agenda | Antecedentes textuales y agenda futura pendiente | Actividad histórica del 3 de junio de 2023 y enlace al mapa municipal de esa edición. Los antecedentes textuales de 2024–2026 siguen disponibles | [Informe de la entrada](https://lapaz.bo/con-la-imagen-del-gran-poder-por-delante-alcalde-inicia-entrada-y-activa-ejercito-de-drones/), [mapa municipal](https://lapaz.bo/mapa-gran-poder-2023/) |
| Memoria | Archivo con todas las tarjetas visibles | Tandas de seis, incorporación de una foto de la reserva licenciada sobre Max Paredes y contexto del fondo MUSEF | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mercado_y_fiesta_La_Paz-Bolivia.jpg), [Inventarios nacionales](https://ich.unesco.org/doc/src/41790.pdf) |
| Multimedia | Galería y reproductor UNESCO | Reseña municipal adicional y galería depurada. El documental UNESCO sigue disponible bajo demanda | [Reseña GAMLP](https://lapaz.bo/documental-del-gran-poder-muestra-historia-la-fe-y-devocion-que-moviliza-a-bailarines/), [video UNESCO](https://ich.unesco.org/es/video/50600) |

## Fuentes, fotografías y licencias

El [inventario de fuentes](../data/sources.json) registra títulos, responsable, fecha de publicación o periodo, URL, fecha de consulta y alcance. Las fechas de registro de colectividades no son fechas de fundación. Las fichas enlazan fuentes institucionales y fotografías por separado.

El [registro de créditos](../data/photo-credits.json) conserva autores, fuentes, condiciones de licencia y destinos. La foto de Mrduranch queda excluida de las páginas, galerías y buscador. La ficha de Commons muestra dos atribuciones de licencia distintas. Se mantiene el registro de la incidencia y las rendiciones locales previas, sin usos activos. Inicio y Santuario usan fotografías de contexto con créditos. [Ficha de la fotografía retirada](https://commons.wikimedia.org/wiki/File:Imagen_del_Se%C3%B1or_del_Gran_Poder_La_Paz,_Bolivia.JPG).

## Matriz de pendientes

| Tema | Pendiente y criterio |
|---|---|
| Historia y Santuario | Profundizar en las distintas lecturas del origen y validar horarios, contacto y accesibilidad con el Santuario. |
| Danzas y fraternidades | Ampliar historias, personajes y vestimenta con fuentes especializadas. Verificar el padrón vigente y las denominaciones íntegras antes de tratar la transcripción como registro oficial. |
| Bordado | Verificar materiales, técnicas y simbolismo por pieza. Conseguir fotografías de taller autorizadas. |
| Recorrido y Agenda | El mapa municipal enlazado sirve como documento histórico. Falta geometría verificable para una capa Leaflet y fuente oficial para la próxima programación. |
| Memoria | Gestionar licencias del archivo institucional antiguo, reunir pares comparables para «Antes y ahora» y obtener consentimiento para relatos. |
| Multimedia | Confirmar inserción de materiales adicionales y permisos de entrevistas. La reseña municipal enlazada es una referencia editorial. |
| Derechos y edición | Resolver la fotografía excluida antes de cualquier eventual reuso y completar la revisión editorial, cultural y de derechos del conjunto. |

## Validación técnica y evidencias

[Resultados de navegador](fase-3-3-validacion.json). Las capturas completas se guardan en `../../GranPoderWeb-Archivo/output/screenshots/` con el patrón `fase-3-3-{vista}-{1440|1024|390}.png`. El control de enlaces del índice encontró 33 entradas con destinos y anclas válidos. Se analizaron 13 JSON y se verificó la sintaxis de los módulos JavaScript.

La publicación sigue bloqueada en los datos y las ocho páginas conservan `noindex, nofollow`. La vista previa se ejecuta con `node dev/server.mjs` en `http://localhost:4173/`.

En Chromium, los 24 escenarios terminaron con cero infracciones axe, desbordamientos horizontales, imágenes locales rotas y errores JavaScript detectados. El menú móvil recuperó el foco al pulsar Escape en las ocho vistas. Las pruebas funcionales cubrieron el buscador global, las fichas de Danzas, el filtro del inventario, «Cargar más», los visores y el zoom de Leaflet de 13 a 14.

La carga de teselas de OpenStreetMap falló en el entorno de prueba. Se comprobó el aviso de desconexión. Se verificó la creación del iframe oficial de YouTube bajo demanda y la ausencia de autoplay. Queda pendiente la reproducción externa efectiva y la prueba con lector de pantalla.

La transferencia local para las capturas osciló entre 166 KB y 1,38 MB por escenario. La medición fuerza la carga de imágenes para capturar la página completa, por lo que no representa la carga inicial ni es comparable con Lighthouse de la Fase 3.2.

| Vista | Escritorio | Tablet | Móvil |
|---|---|---|---|
| Inicio | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-inicio-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-inicio-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-inicio-390.png) |
| Conoce el Gran Poder | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-gran-poder-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-gran-poder-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-gran-poder-390.png) |
| Danzas | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-danzas-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-danzas-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-danzas-390.png) |
| Fraternidades | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-fraternidades-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-fraternidades-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-fraternidades-390.png) |
| Vestimenta | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-vestimenta-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-vestimenta-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-vestimenta-390.png) |
| Recorrido y Agenda | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-recorrido-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-recorrido-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-recorrido-390.png) |
| Memoria | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-memoria-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-memoria-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-memoria-390.png) |
| Multimedia | [1440 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-multimedia-1440.png) | [1024 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-multimedia-1024.png) | [390 px](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-multimedia-390.png) |
