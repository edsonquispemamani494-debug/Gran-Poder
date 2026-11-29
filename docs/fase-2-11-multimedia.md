# Fase 2.11 - Multimedia

## Implementación

Se desarrolló `pages/multimedia.html` conforme al wireframe de la Guía Maestra: hero editorial, navegación temática para Videos, Fotografías y Entrevistas, reproductor protagonista con selección lateral, galería destacada y footer compartido.

La presentación fotográfica usa un carrusel horizontal de composición cinematográfica, distinto de la retícula documental de Memoria. Las entrevistas se mantienen como un estado pendiente compacto porque no existen declaraciones autorizadas.

## Funcionalidades

- Carga bajo demanda del reproductor oficial de YouTube, sin autoplay.
- Ficha documental visible con producción, plataforma, derechos y condiciones de inserción.
- Galería horizontal responsive con controles, desplazamiento táctil y teclado.
- Visor fotográfico mediante `dialog` nativo.
- Navegación con flechas, cierre con Escape y restauración del foco.
- Créditos, fuentes y licencias accesibles desde cada registro.
- Menú móvil con trampa de foco y retorno al disparador.
- Animaciones discretas y desactivación mediante `prefers-reduced-motion`.

## Validación

| Prueba | Resultado |
|---|---|
| Resoluciones 1440, 1024 y 390 px | Correcto |
| Desbordamiento horizontal | 0 px |
| Fotografías locales rotas | 0 |
| Errores JavaScript | 0 |
| Controles táctiles menores de 44 px | 0 |
| Registros fotográficos cargados | 8 |
| Videos oficiales documentados | 1 |
| Creación del iframe oficial | Correcta |
| Visor: flechas y Escape | Correcto |
| Restauración del foco del visor | Correcta |
| Menú móvil y restauración del foco | Correcto |
| Enlace a Multimedia desde Inicio y páginas internas | Correcto |

El entorno automatizado restringe la conexión externa del iframe de YouTube; se verificaron su creación, URL oficial y controles del sitio. La reproducción final depende de conexión a Internet y disponibilidad del proveedor.

## Capturas

- `../../GranPoderWeb-Archivo/output/screenshots/multimedia-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/multimedia-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/multimedia-390.png`
- `../../GranPoderWeb-Archivo/output/screenshots/multimedia-visor-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/multimedia-reproductor-1440.png`

## Pendientes

- Revisión cultural y editorial de la selección.
- Videos adicionales con inserción verificable.
- Entrevistas con autorización y contexto documental.
- Validación final de medidas cuando estén disponibles los archivos originales de Figma.

## Visualización

Ejecutar `node dev/server.mjs` y abrir `http://localhost:4173/pages/multimedia.html`.

