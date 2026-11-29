# Manual de actualización de contenidos

## Ediciones, ruta y agenda

Trabaja en `data/recorrido-agenda.json`. Registra la institución, URL directa y fecha de consulta en `sources`. Conserva los identificadores que reciben enlaces.

- Para anunciar solo el día de una próxima Entrada, usa el estado `announced-date`, el año en `nextEdition.edition`, la fecha `date` en formato `AAAA-MM-DD` y un `sourceId` válido. Deja `startsAt` en `null`. La portada contará hasta el inicio de ese día en La Paz e indicará que la hora de la Entrada sigue por confirmar. Cuando también se confirme la hora, usa el estado `verified-official` y registra `startsAt` en ISO 8601 con zona horaria explícita. Actualiza el texto de respaldo de Inicio si cambia el día anunciado.
- Agrega cada actividad confirmada a `verifiedActivities`, con `edition`, `status: "verified-official"` y sus `sourceIds`. Para antecedentes usa `historicalActivities`. El campo `rosterId` permite enlazar a una actividad del directorio.
- Para una ruta oficial nueva usa `currentRoute`, con `edition`, `status: "verified-official"`, `start`, `finish` y `sourceIds`. Agrega `itinerary` y `points` solo con evidencia. Cada punto requiere etiqueta, coordenadas, URL y nota. Archiva las rutas pasadas en `historicalRoutes`.
- `mappedSegments` usa arreglos [latitud, longitud] y fuentes que respaldan cada tramo. El estado `orientative-verified-segment` se dibuja con una línea discontinua. Conserva en texto los tramos que no puedan verificarse.

## Fraternidades y danzas

Agrega programas por actividad en `data/fraternidades.json`, con estado, edición y fuentes. Cada registro requiere `id`, `name`, `dance`, `order` y `sourceIds`. `time` puede ser nulo. La Promesa y la Entrada son programas separados. El inventario histórico de 2017 permanece en `officialInventory`.

Usa `data/danzas.json` para las fichas ilustradas y su apartado `documentedInventory` para las fichas complementarias. Las variantes nominativas van en `aliases`. Añade la actividad o documento donde consta la danza y enlaza la fuente. Confirma que la imagen represente la danza y la festividad.

## Imágenes, videos y buscador

- Guarda variantes WebP con 480, 960 y 1920 px cuando el original los permita. Declara la anchura real de la variante mayor si es menor de 1920 px. Mantén dimensiones, encuadre, texto alternativo y crédito junto a cada registro. Actualiza `data/photo-credits.json` con autoría, URL original, licencia, consulta, cambios y destinos.
- En `data/multimedia.json`, conserva la URL original, institución, año verificado, proveedor y condiciones de inserción. Prueba el reproductor del proveedor antes de registrar un video como insertable. Los testimonios requieren consentimiento de reutilización y contexto editorial.
- Ejecuta `node dev/update-search-index.mjs` tras actualizar datos. Comprueba que la primera coincidencia esperada llegue a la ficha, fotografía o actividad correspondiente.
- Conserva los bloqueos de publicación hasta que se autorice expresamente su cambio.
