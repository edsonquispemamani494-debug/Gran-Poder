# Guía técnica, de uso y actualización

## Arquitectura

El sitio tiene ocho páginas HTML estáticas, con estilos en `css/`, módulos ES en `js/`, fotografías y fuentes locales en `assets/`, y registros en `data/`. El buscador carga un índice JSON. Leaflet se sirve desde el paquete local, solicita teselas externas bajo demanda y conserva un itinerario alternativo en texto. Los videos se activan por decisión del visitante, mediante el reproductor original. El contenido y las herramientas académicas quedan en el proyecto fuente. `dist/` contiene los archivos de ejecución y agrupa los estilos propios por página. El servidor local aplica gzip a CSS, HTML, JavaScript y JSON. El hosting público deberá encargarse de la compresión y caché de sus respuestas.

## Guía de usuario e inventario

| Página | Uso y funciones |
| --- | --- |
| Inicio | Explora los accesos visuales, la fecha anunciada, el carrusel fotográfico y el documental bajo demanda. |
| Conoce el Gran Poder | Usa la navegación interna para llegar a historia, cronología, patrimonio, promesas, devoción y santuario. |
| Danzas | Busca por nombre o alias, filtra las fichas ilustradas y abre los detalles de cada registro disponible. |
| Fraternidades | Selecciona la actividad histórica, busca una agrupación, filtra por danza, cambia el orden o consulta el inventario de 2017. |
| Vestimenta y Bordado | Desplaza la galería y abre el visor. Consulta las secciones de técnicas y oficios. |
| Recorrido y Agenda | Selecciona una edición, consulta el itinerario, usa los marcadores y filtra la agenda. Los roles enlazados conservan su actividad original. |
| Memoria | Filtra el archivo por año o texto y usa «Mostrar más» para ampliar la selección. |
| Multimedia | Selecciona un video, elige reproducirlo o abre la fuente externa. La galería permite abrir cada fotografía con crédito. |

El buscador y el menú móvil están en el encabezado. Recorre controles con Tab, actívalos con Enter y usa Escape para cerrar los visores, el menú o la búsqueda. En el mapa puedes abrir marcadores con el teclado. Algunos recursos externos necesitan conexión.

## Actualización

Edita los JSON del proyecto fuente, no sus copias de distribución. La [guía de contenidos](fase-3-6-manual-contenidos.md) detalla los campos para ediciones, actividades, recorridos, roles, fichas y medios. El inventario de Memoria se mantiene en `data/memoria.json`, Vestimenta en `data/vestimenta.json` y la documentación de historia, devoción y santuario en `data/gran-poder.json`. Las listas y fichas dinámicas se alimentan del JSON. Cuando cambie una afirmación reproducida en un texto editorial HTML, actualiza también ese texto de respaldo.

Registra autoría, licencia, URL, fecha de consulta y alcance antes de añadir registros o archivos. Mantén separados los programas de Promesa y Entrada. Distingue el itinerario textual de cualquier tramo cartográfico orientativo. Tras editar fichas o medios, ejecuta `node dev/update-search-index.mjs` y comprueba las búsquedas y las anclas.

### Fuentes y derechos

- [Inventario general](../data/sources.json), [registro cartográfico y de agenda](../data/recorrido-agenda.json) y [documentación de fraternidades](../data/fraternidades.json).
- [Créditos fotográficos](../data/photo-credits.json), [registro audiovisual](../data/multimedia.json) y [archivo documental](../data/memoria.json). Cada entrada documenta los derechos según el recurso.
- [Montserrat](../assets/fonts/montserrat-OFL.txt), [Playfair Display](../assets/fonts/playfair-display-OFL.txt), [Leaflet](../assets/vendor/leaflet/LICENSE) y [atribución de OpenStreetMap](https://www.openstreetmap.org/copyright).

## Compilar y revisar

1. Desde la raíz ejecuta `node dev/server.mjs 4173 --dist` y abre `http://127.0.0.1:4173/`. La distribución se sirve por HTTP local para que funcionen módulos y JSON.
2. Para regenerar la entrega, guarda la carpeta `dist/` anterior con otro nombre y ejecuta `node dev/export-review.mjs --dist`. El exportador rechaza un destino no vacío.
3. Si la revisión se aloja temporalmente en un subdirectorio con control de acceso, añade `--prefix=/nombre-del-subdirectorio/` para ajustar la página 404. Para el destino definitivo usa `--base=` seguido de la URL HTTPS autorizada, terminada en `/` e incluido el prefijo real. Esto genera canónicas, URL de Open Graph y sitemap con direcciones absolutas.
4. Verifica Inicio, una página interna, un JSON, una imagen y una URL inexistente en la ruta de destino. Repite los flujos y valida el índice tras cada modificación de datos.

### Repetir las auditorías

La versión probada usa Node.js 24, Edge, Playwright Core 1.56.1, axe-core 4.10.3 y Lighthouse 12.8.2. Instala las tres herramientas de prueba en un directorio separado del sitio si necesitas repetirlas en otro equipo. Desde la raíz del proyecto, pasa ese directorio como argumento a `node dev/validate-delivery.mjs` y `node dev/measure-delivery.mjs`. Puedes indicar otro ejecutable de navegador mediante `GP_BROWSER`. La medición Lighthouse requiere un navegador basado en Chromium. Ejecuta las mediciones sin auditorías concurrentes.

## Publicación después de la autorización expresa

1. Cierra las verificaciones y permisos editoriales de la [entrega](fase-4-0-entrega-definitiva.md) y confirma la URL definitiva. Decide con el responsable si corresponde habilitar la indexación.
2. Compila con la URL base definitiva. Si también se autoriza indexar, actualiza expresamente `publication.allowed` donde corresponda, las etiquetas robots del HTML y `robots.txt` en el código fuente. Regenera y verifica el paquete. Si se mantiene privado, usa control de acceso del hosting.
3. En GitHub Pages despliega **el contenido de `dist/`** como artefacto estático de Pages o desde la raíz de una rama de publicación autorizada. Para un sitio de repositorio, incluye su subdirectorio real en la URL base. En Netlify, configura `dist` como directorio de publicación o usa una carga manual de esa carpeta. En hosting estático convencional, sube su contenido al directorio web y configura `404.html` como documento de error. Activa HTTPS y las redirecciones al dominio definitivo.
4. Prueba Inicio, páginas internas, la 404 con estado HTTP 404, JSON, URLs absolutas, teselas, reproducción y créditos en el destino. Si se autorizó indexar, remite el sitemap al buscador. Guarda el paquete aprobado para revertir una publicación.

La protección `noindex` y `Disallow: /` de esta entrega sigue vigente. Estas directivas no restringen el acceso a archivos en un servidor.
