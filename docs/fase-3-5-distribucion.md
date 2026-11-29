# Archivos de ejecución y de evaluación

| Destino | Archivos |
|---|---|
| Ejecución del sitio | `index.html`, las siete vistas de `pages/`, estilos en `css/`, módulos en `js/`, `assets/icons/`, `assets/fonts/` con sus licencias, `assets/vendor/leaflet/` con su licencia y las imágenes referidas por HTML o los datos activos. |
| Datos activos | `danzas.json`, `fraternidades.json`, `gran-poder.json`, `memoria.json`, `multimedia.json`, `photo-credits.json`, `recorrido-agenda.json`, `search-index.json`, `sources.json`, `vestimenta.json`. |
| Desarrollo local | `dev/server.mjs`, `dev/components.html` y `../../GranPoderWeb-Archivo/tmp/` con los instaladores y scripts locales de auditoría. El sitio no necesita Node ni paquetes npm en producción. |
| Evidencia académica | `docs/`, `../../GranPoderWeb-Archivo/output/screenshots/` y `../../GranPoderWeb-Archivo/output/auditoria/`. |
| Reserva histórica | `data/agenda.json`, `data/recorrido.json` y `data/credits.json` sin referencias de ejecución. Directorios vacíos de audio y vídeo y versiones de reserva se conservan como antecedente. |

Para un futuro empaquetado, tomar la lista de ejecución y excluir expresamente las tres variantes de `imagen-senor-gran-poder-2010`. Se conservan en el espacio de trabajo y figuran solo en el registro de exclusión. Excluir también `.gitkeep`, reservas sin uso, informes y módulos de prueba. Mantener las atribuciones y licencias necesarias junto con los recursos activos.

Esta clasificación es para una entrega autorizada posterior. La versión de evaluación se ejecuta localmente con `node dev/server.mjs`. Los datos de publicación y las etiquetas robots continúan bloqueados.
