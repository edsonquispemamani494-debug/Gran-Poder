# Fase 3.2 — Matriz de errores

Fecha de control: 24 de noviembre de 2026.

| Gravedad | Vista / archivo | Ubicación | Hallazgo y causa | Corrección aplicada | Estado |
|---|---|---|---|---|---|
| Importante | Conoce / `css/gran-poder.css` | Numeración editorial | Texto dorado sobre fondo claro no alcanzaba contraste AA (2,07:1). | Se sustituyó por el granate oficial, conservando jerarquía y composición. | Corregido; axe sin infracción. |
| Importante | Recorrido / `css/recorrido.css` | Bandera de estado documental | Granate sobre dorado producía contraste insuficiente (4,3:1). | Texto blanco y tratamiento translúcido de alto contraste. | Corregido; axe sin infracción. |
| Importante | Memoria / `css/memoria.css` | Cita de memoria oral | Dorado sobre fondo claro no alcanzaba contraste AA. | Se aplicó el granate oficial. | Corregido; axe sin infracción. |
| Importante | Vestimenta / `js/vestimenta.js`, `css/vestimenta.css` | Error de carga JSON | El fallo podía dejar el carrusel sin explicación ni estado operativo coherente. | Estado visible de error, controles deshabilitados y sin error de página. | Corregido y probado mediante bloqueo intencional del JSON. |
| Importante | Ocho vistas | Elementos genéricos con ARIA | Algunos `aria-label` estaban en elementos cuyo rol implícito no lo admite. | Roles semánticos `group`, `region` y `note` según el caso. | Corregido; axe: 0 infracciones. |
| Importante | Ocho vistas | Enlace de marca | El nombre accesible impuesto no contenía todo el texto visible. | Se eliminó el nombre redundante y se conserva el texto visible como nombre accesible. | Corregido. |
| Importante | Imágenes / HTML, JS y datos | Carga móvil | Se servían recursos de 960/1920 px en 390 px. | Se crearon 19 variantes WebP de 480 px y se añadieron a `srcset` estático y dinámico. | Corregido; mejora de peso medida. |
| Menor | CSS de página | Header temporal | Estilos repetidos para marca temporal y acciones del header. | Se centralizaron en `css/components.css`. | Corregido. |
| Menor | Ocho vistas | Regiones y grupos | Varias agrupaciones visuales no anunciaban su función de forma consistente. | Se añadieron roles y nombres a agenda, línea temporal, galería, leyenda, filtros y riel multimedia. | Corregido. |
| Menor | Google Fonts | Carga externa | La tipografía depende de un servicio externo; puede fallar sin conexión y genera avisos en la medición aislada. | No se modificó por requerir decisión de distribución/licencia. | Abierto; autoalojar antes de publicación. |
| Menor | Inicio y Vestimenta | Imágenes responsivas | Lighthouse aún estima ahorro adicional de 269 KB y 210 KB, respectivamente. | Ya existe corte móvil; faltan cortes intermedios/compresión editorial final. | Abierto, no bloquea el prototipo. |
| Crítico documental/legal | `data/photo-credits.json` | `imagen-senor-gran-poder-2010` | La página de Commons muestra referencias incompatibles CC BY 3.0 y CC BY-SA 3.0; la API y el registro no coinciden. | No se adivinó la licencia ni se cambió el dato. | Abierto; retirar o aclarar con el titular antes de publicar. |

No quedaron errores técnicos críticos abiertos. El hallazgo legal abierto sí bloquea la publicación.
