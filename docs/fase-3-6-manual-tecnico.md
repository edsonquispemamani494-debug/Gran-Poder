# Manual técnico de la versión de revisión

Desde la terminal integrada de Visual Studio Code, en la raíz del proyecto:

```powershell
node dev/server.mjs
```

Abre [Inicio local](http://127.0.0.1:4173/) mediante HTTP. Para usar otro puerto, ejecuta `node dev/server.mjs 4176` y abre [Inicio en 4176](http://127.0.0.1:4176/). El sitio es estático. HTML, CSS, JS y JSON se sirven sin compilación. Las fuentes WOFF2 y Leaflet están en local con sus licencias. OpenStreetMap y YouTube requieren conexión. El itinerario y los enlaces originales para video permanecen accesibles ante fallas del proveedor.

## Copia local

```powershell
node dev/update-search-index.mjs
node dev/export-review.mjs
```

El exportador crea una carpeta fechada bajo `../../GranPoderWeb-Archivo/output/` con las ocho vistas, 404 personalizada, robots, hojas de estilo, módulos, JSON activos y recursos necesarios. No incluye el cotejo preliminar de la Entrada, scripts de desarrollo ni las tres versiones de la foto retirada por licencia ambigua. Los documentos permanecen en `docs/`; las capturas y exportaciones se conservan en la carpeta hermana `GranPoderWeb-Archivo/`.

Con un dominio y ruta base autorizados se puede ejecutar `node dev/export-review.mjs --base=<URL-base-HTTPS-terminada-en-barra>`, sustituyendo todo el valor entre signos angulares. Se generan sitemap y URL absolutas de Open Graph y canonical en la copia. La configuración de acceso e indexación sigue bloqueada y el proceso escribe solo en el equipo local. Para servir la 404 en alojamiento estático, configurar `404.html` como documento de error HTTP 404 y verificar el prefijo base si se instala en un subdirectorio.

## Verificación

Los resultados de axe, interacción y Lighthouse se vinculan desde el informe de la fase. El menú móvil debe poder cerrarse con Escape y devolver el foco, la selección histórica debe cambiar las referencias del mapa, y el enlace original de cada video debe estar disponible aunque YouTube falle. Una navegación por una URL inexistente con aceptación HTML debe devolver 404 y un enlace a Inicio.
