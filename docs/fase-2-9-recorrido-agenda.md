# Fase 2.9 — Recorrido y Agenda

## Resultado

Se implementó `pages/recorrido.html` conforme al wireframe de Recorrido y Agenda de la Guía Maestra: hero editorial, navegación temática, mapa a la izquierda, panel de recorrido a la derecha, agenda y footer. La composición se adapta a 1440, 1024 y 390 px.

El mapa usa Leaflet 1.9.4 alojado localmente y teselas de OpenStreetMap. Permite zoom, desplazamiento, teclado y recentrado. No se dibujaron rutas, marcadores, calles ni puntos de servicio porque no se encontró geometría oficial futura verificable.

## Criterio documental

- Consulta realizada: 20 de noviembre de 2026.
- Próximo recorrido oficial: pendiente de publicación.
- Próxima agenda oficial: pendiente de publicación.
- Actividades futuras verificadas: 0.
- Rutas publicadas en el mapa: 0.
- Marcadores publicados en el mapa: 0.
- Se incluyen antecedentes textuales 2026, 2025 y 2024, identificados de forma visible como históricos y sin geometría.
- `publication.allowed` permanece en `false`.

## Fuentes

1. Gobierno Autónomo Municipal de La Paz, artículo directo del 15 de julio de 2026: confirma para la edición 2026 el tramo resumido desde el Cementerio General hasta el final de la avenida Camacho. No aporta geometría reutilizable.
2. GAMLP / AMUN, publicación del 5 de mayo de 2025: confirma el resumen histórico Cementerio General–parque de los Monos para 2025.
3. Agencia Municipal de Noticias, publicación del 22 de mayo de 2024: aporta un itinerario textual de la edición 2024. Se conserva como texto, no como polilínea.
4. OpenStreetMap / Nominatim: centro del municipio de La Paz usado exclusivamente para el encuadre del mapa base.

El detalle completo de institución, URL, publicación, consulta y alcance está en `data/recorrido-agenda.json`.

## Funcionalidades

- Leaflet y OpenStreetMap con atribución visible.
- Zoom mediante controles, rueda y teclado.
- Desplazamiento táctil y con puntero.
- Botón de recentrado que no simula una ruta.
- Estado de conexión con región `aria-live`.
- Alternativa textual siempre disponible.
- Aviso específico cuando las teselas no cargan.
- Antecedentes históricos desplegables con enlaces a fuentes.
- Navegación temática con sección activa.
- Menú móvil con trampa de foco, cierre con Escape y restitución del foco.
- Animaciones discretas y anulación con `prefers-reduced-motion`.

## Pruebas realizadas

| Prueba | 1440 px | 1024 px | 390 px |
|---|---:|---:|---:|
| Desbordamiento horizontal | 0 px | 0 px | 0 px |
| Teselas OSM cargadas en la prueba | 15 | 12 | 9 |
| Zoom inicial / teclado / recentrado | 13 / 14 / 13 | 13 / 14 / 13 | 13 / 14 / 13 |
| Rutas / marcadores | 0 / 0 | 0 / 0 | 0 / 0 |
| Errores JavaScript | 0 | 0 | 0 |
| Controles táctiles menores de 44 px | — | — | 0 |

Prueba offline: Leaflet se inicializa desde archivos locales, el panel alternativo aparece y el estado informa “Mapa base sin conexión. Ruta oficial pendiente.” No se registraron errores de JavaScript.

## Capturas

- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-390.png`
- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-mapa-1440.png`

## Pendientes

- Sustituir el estado vacío cuando una institución competente publique la próxima ruta y agenda.
- Solicitar geometría oficial (GeoJSON, GPX o coordenadas auditables) antes de dibujar una polilínea o marcadores.
- Incorporar fecha, hora, inicio, final, actividades y lugares solo con fuente oficial vigente.
- Mantener la publicación bloqueada hasta concluir la revisión documental general.

## Visualización local

Desde la raíz del proyecto en Visual Studio Code:

```powershell
node dev/server.mjs
```

Abrir `http://localhost:4173/pages/recorrido.html`.
