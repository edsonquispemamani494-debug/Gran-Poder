# Validación final del sitio web del Gran Poder

**Dictamen del 25 de noviembre de 2026:** versión apta para evaluación académica local con las limitaciones registradas. La autorización editorial, documental y técnica para publicación queda pendiente. Sigue vigente el bloqueo de datos y las ocho vistas conservan `noindex, nofollow`.

## Matriz de validación y capturas finales

| Vista | Control ejecutado y resultado | Capturas en px |
|---|---|---|
| Inicio | Accesos, plegables, búsqueda global y contador en espera. Activación del contador con datos de prueba. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-inicio-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-inicio-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-inicio-390.png) |
| Conoce el Gran Poder | Anclas de historia y patrimonio, encabezados y enlaces de la cronología. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-gran-poder-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-gran-poder-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-gran-poder-390.png) |
| Danzas | Seis fichas, filtro por texto y año, limpieza del filtro, apertura y cierre con Escape. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-danzas-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-danzas-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-danzas-390.png) |
| Fraternidades | 69 registros históricos; Eucaliptus devuelve una coincidencia. Ficha y retorno del foco. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-fraternidades-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-fraternidades-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-fraternidades-390.png) |
| Vestimenta y Bordado | Desplazamiento con flechas, ampliación y retorno al control del visor. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-vestimenta-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-vestimenta-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-vestimenta-390.png) |
| Recorrido y Agenda | Leaflet inicia y aumenta de zoom 13 a 14. Aviso sin teselas y antecedentes legibles. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-recorrido-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-recorrido-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-recorrido-390.png) |
| Memoria | Filtro por año, foco conservado, carga de 6 a 12 fotos y visor sin fallo de contraste. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-memoria-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-memoria-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-memoria-390.png) |
| Multimedia | Galería, visor y reproductor oficial bajo demanda. El enlace original sigue accesible. | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-multimedia-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-multimedia-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-5-multimedia-390.png) |

Microsoft Edge (Chromium 157.0.4341.60) fue el navegador disponible. Las 24 combinaciones de vista y resolución produjeron cero desbordamientos horizontales, imágenes locales rotas, errores JavaScript durante carga normal o infracciones axe. Se confirmaron 55 destinos internos únicos, incluidas anclas y entradas de búsqueda. Chrome, Firefox y Safari/WebKit no estuvieron instalados en el entorno. Las resoluciones se emularon en escritorio.

El menú móvil se abrió y cerró con Escape en las ocho vistas. El buscador mostró resultados y estado vacío, permitió recorrer resultados con flechas y devolvió el foco al botón. Los seis módulos que consumen datos propios mostraron sus alternativas al simular un HTTP 503. El encabezado de cada vista permitió alcanzar «Saltar al contenido» con foco visible. La verificación de accesibilidad se complementó con Lighthouse y revisión de diálogos.

## Matriz de errores y correcciones

| Hallazgo | Corrección y verificación | Archivos |
|---|---|---|
| Pie de la foto de Memoria invadía el antetítulo y causaba contraste insuficiente | Filas independientes para imagen y crédito. Antetítulo granate sobre el fondo claro. Axe pasó en el visor abierto. | `css/memoria.css` |
| Filtro por año de Memoria reemplazaba el botón enfocado | Restitución del foco al filtro activo. Activación con Enter verificada. | `js/memoria.js` |
| Limpiar el filtro de Danzas podía dejar la lista anterior | Render posterior al reinicio nativo. Prueba pasó de seis a una ficha y volvió a seis. | `js/danzas.js` |
| Hojas remotas de fuentes bloqueaban la pintura en red restringida | Se alojaron siete WOFF2 y dos licencias. Carga verificada en las ocho vistas y MIME correcto en el servidor nuevo. | `assets/fonts/`, `css/fonts.css`, HTML y `dev/server.mjs` |
| Candidatos móviles de la foto principal admitían reducción de peso | Dos variantes WebP para Inicio y registro actualizado. Sus dimensiones, crédito y prioridad alta se preservan. | `assets/images/gran-poder/`, `index.html`, `data/photo-credits.json` |
| Transferencia de estilos y datos sin comprimir en vista previa | Gzip negociado para recursos de texto. Comprobado con una solicitud local. | `dev/server.mjs` |

## Validación documental y servicios

El registro cuenta con 19 fotografías: 17 integradas, una en reserva y una excluida. Todas las rutas locales declaradas existen. La imagen de Mrduranch permanece únicamente en el registro de exclusión y reserva. La comprobación de HTML, datos activos, buscador y elementos de imagen del navegador confirmó que no se reincorporó a las vistas. La fuente presenta referencias a CC BY 3.0 y CC BY-SA 3.0. [Ficha de Commons](https://commons.wikimedia.org/wiki/File:Imagen_del_Se%C3%B1or_del_Gran_Poder_La_Paz,_Bolivia.JPG).

El inventario de 2017 se identifica como histórico. Se conserva la distinción entre los antecedentes de 2024–2026, el mapa municipal de 2023 y la ruta futura. La fecha del contador y el recorrido vigente siguen sin confirmar. [Mapa municipal de 2023](https://lapaz.bo/mapa-gran-poder-2023/).

En Edge se intentó obtener las teselas y reproducir el documental. Se verificaron el aviso de desconexión, el zoom de Leaflet, los antecedentes textuales, la inserción oficial bajo demanda y el acceso al vídeo original. La conexión no permitió verificar la imagen del mapa base ni el avance del vídeo. De 14 destinos externos detectados en la interfaz, se ensayaron 11 enlaces institucionales desde Edge y no respondieron en ese entorno. La comprobación externa independiente confirmó la ficha turística y el mapa municipal. UNESCO mostró una verificación de visitante y la reproducción sigue pendiente. [Turismo La Paz](https://lapaz.bo/turismo/gran-poder/) · [Video del expediente UNESCO](https://ich.unesco.org/es/video/50600) · [Atribución de OpenStreetMap](https://www.openstreetmap.org/copyright).

## Pendientes y decisión

| Pendiente | Criterio de cierre |
|---|---|
| Compatibilidad | Repetir en Chrome, Firefox y Safari/WebKit cuando estén disponibles, y en dispositivos físicos. |
| Accesibilidad | Probar lectores de pantalla y revisar visualmente contraste sobre cada fotografía. |
| Proveedores | Confirmar teselas y reproducción efectiva en red autorizada. |
| Rendimiento | Repetir Lighthouse en el alojamiento final. Atender LCP y las vistas con Performance inferior a 90. |
| Contenido y derechos | Obtener agenda, fecha y geometría oficiales y completar la revisión cultural y de derechos. Mantener fuera la fotografía excluida. |
| Evaluación con usuarios | El investigador aplica el protocolo y el cuestionario, documenta observaciones y revisa los resultados antes de autorizar cambios. |

## Documentación vinculada

- [Accesibilidad](fase-3-5-accesibilidad.md) y [rendimiento](fase-3-5-rendimiento.md).
- [Guía de tareas con usuarios](fase-3-5-guia-usabilidad.md) y [cuestionario posterior](fase-3-5-cuestionario.md).
- [Separación de ejecución, desarrollo y evidencia](fase-3-5-distribucion.md). Se conservaron los informes y las capturas. La revisión de archivos de imágenes y fuentes no encontró binarios idénticos de más de 1 KB en `assets/`.
- [Escenarios responsive](fase-3-5-validacion.json), [pruebas detalladas](fase-3-5-pruebas-detalladas.json), [Inicio y contador](fase-3-5-inicio-verificacion.json), [filtros y servidor](fase-3-5-filtros-y-servidor.json).

Para revisión local, ejecutar `node dev/server.mjs` y abrir `http://localhost:4173/`. Si ese puerto está ocupado, `node dev/server.mjs 4175` sirve la misma versión en `http://localhost:4175/`.
