# Fase 3.1 — Informe de integración general

Fecha: 23 de noviembre de 2026.  
Alcance: Inicio y siete páginas internas.  
Estado: prototipo integrado; publicación bloqueada.

## Resultado

Las ocho vistas quedaron conectadas mediante una navegación uniforme, un buscador global documental y componentes compartidos. La revisión no modificó la arquitectura ni el contenido cultural aprobado: se corrigieron únicamente inconsistencias de integración, accesibilidad y responsive.

La composición se contrastó con la arquitectura y los wireframes de la Guía Maestra. La fidelidad continúa siendo provisional donde faltan archivos originales de Figma.

## Implementación realizada

### Navegación

- Se normalizó la navegación principal a ocho destinos y al mismo orden en todas las páginas.
- Se agregó Multimedia a los contextos donde todavía no estaba disponible.
- Se mantuvo un único indicador activo por página en desktop y móvil.
- Se actualizaron las notas del menú móvil para reflejar el estado integrado del prototipo.
- Se auditaron enlaces internos y anclas: no quedaron destinos locales rotos.

### Buscador global

- Se creó `data/search-index.json` con 27 registros permitidos por la política documental.
- Se implementó un diálogo compartido desde `js/navigation.js`, disponible en las ocho vistas.
- Cada resultado muestra sección, tipo, título, resumen y enlace exacto.
- La búsqueda normaliza mayúsculas y diacríticos, ordena por relevancia y limita la lista a doce resultados.
- Se añadieron estado inicial, estado sin resultados, navegación por flechas, cierre por Escape, clic en fondo y retorno del foco.
- El buscador no indexa como confirmados los datos pendientes de verificación.

### Coherencia y accesibilidad

- Se centralizó la presentación del buscador en `css/components.css`.
- Los campos de búsqueda y filtros de Danzas alcanzan un mínimo de 44 px.
- Se aumentó el texto auxiliar de atribución de Leaflet y el crédito del poster multimedia.
- Se verificaron textos alternativos, foco visible, diálogos, retorno del foco, menú móvil y `prefers-reduced-motion`.
- Escape cierra siempre el buscador aun cuando el foco está en el campo de tipo `search`.

## Errores encontrados y corregidos

| Hallazgo | Corrección |
|---|---|
| El botón de búsqueda estaba deshabilitado o actuaba solo como acceso local en algunas vistas. | Se conectó al buscador global compartido. |
| Los headers mezclaban ocho y nueve enlaces y presentaban órdenes distintos. | Se unificaron en ocho vistas y un solo orden. |
| Las notas del menú móvil conservaban nombres de fases anteriores. | Se reemplazaron por un aviso documental común. |
| Dos controles de Danzas medían 42 px de alto. | Se ajustaron al token táctil de 44 px. |
| La atribución del mapa y un crédito multimedia quedaban por debajo del tamaño auxiliar recomendable. | Se elevaron a tamaños legibles sin alterar la composición. |
| Escape podía limpiar primero el campo del buscador antes de cerrar el diálogo. | Se capturó Escape en el diálogo y se restauró el foco al disparador. |
| La primera evidencia automática capturaba secciones durante su transición de entrada. | Se añadió una espera controlada antes de las capturas finales. |

## Pruebas realizadas

- 24 pasadas visuales: 8 páginas × 3 resoluciones.
- Cero desbordamientos horizontales.
- Cero imágenes locales rotas y cero imágenes sin `alt`.
- Cero controles visibles menores de 44 px.
- Cero errores JavaScript detectados en la navegación principal.
- Menú móvil: foco inicial en cerrar, cierre por Escape y retorno del foco en las ocho vistas.
- Buscador: tres resultados para “morenada”, cero para una consulta inexistente, flechas funcionales y foco restaurado.
- Danzas y Fraternidades: búsquedas, filtros y fichas funcionales.
- Vestimenta, Memoria y Multimedia: visores abiertos, cerrados por Escape y foco restaurado.
- Recorrido: Leaflet iniciado, zoom disponible, cero rutas ficticias y estado sin conexión accesible.
- Multimedia: reproductor oficial bajo demanda mediante `youtube-nocookie.com`, sin reproducción automática.
- Movimiento reducido: preferencia detectada y ningún elemento de revelado quedó oculto.

## Evidencia

- Capturas responsive: `../../GranPoderWeb-Archivo/output/screenshots/integracion-{vista}-{1440|1024|390}.png` (24 archivos).
- Buscador desktop: `../../GranPoderWeb-Archivo/output/screenshots/buscador-global-1440.png`.
- Buscador móvil: `../../GranPoderWeb-Archivo/output/screenshots/buscador-global-390.png`.
- Matriz funcional: `docs/matriz-integracion-fase-3-1.md`.

## Pendientes

1. Validar medidas exactas contra los archivos originales de Figma cuando estén disponibles.
2. Sustituir identidad temporal por el logotipo autorizado.
3. Completar historia, fechas, recorridos, agenda, testimonios y fuentes solo mediante revisión documental competente.
4. Realizar una prueba manual con lectores de pantalla reales y usuarios antes de cualquier publicación.
5. Revisar editorialmente el inventario completo de créditos y permisos.
6. La disponibilidad de teselas de OpenStreetMap y del reproductor externo depende de la conexión y del proveedor; existen estados alternativos accesibles.

## Bloqueo de publicación

`publication.allowed` o `publicationAllowed` permanece en `false` en todos los conjuntos documentales aplicables. El sitio no fue publicado.

## Visualización local

Desde la raíz del proyecto:

```powershell
node dev/server.mjs
```

Abrir `http://localhost:4173/`. Desde Inicio se puede recorrer las ocho vistas y usar el buscador del header.
