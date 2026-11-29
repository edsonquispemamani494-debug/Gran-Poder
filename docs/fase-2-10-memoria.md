# Fase 2.10 - Memoria

## Implementación

Se desarrolló `pages/memoria.html` siguiendo el wireframe de la Guía Maestra: hero editorial, navegación temática con Archivo fotográfico, Antes y ahora y Testimonios, retícula documental y footer compartido.

El archivo contiene 13 fotografías reales entre 2010 y 2024, almacenadas en WebP y documentadas con título, autor, fecha, fuente, licencia, crédito y texto alternativo.

## Interactividad

- Búsqueda instantánea por título, autor, año y descripción.
- Ocho controles de filtro: Todos y siete años documentados.
- Combinación de búsqueda y año.
- Estado sin resultados con restauración completa.
- Visor ampliado mediante `dialog` nativo.
- Navegación anterior y siguiente con botones o flechas del teclado.
- Cierre con Escape y restauración del foco al disparador.
- Menú móvil con trampa de foco y cierre con Escape.
- Navegación temática con sección activa.
- Movimiento reducido respetado.

## Estados documentales

- «Antes y ahora» permanece pendiente porque no existen pares comparables verificados.
- Memoria oral permanece pendiente porque no existen testimonios autorizados.
- No se incorporaron citas, testimonios ni interpretaciones culturales inventadas.
- `publication.allowed` es `false`.

## Validación automatizada

| Prueba | Resultado |
|---|---|
| Registros cargados | 13 |
| Filtros | Todos + 7 años |
| Filtro 2014 | 3 resultados |
| Búsqueda «Carlillasa» combinada con 2014 | 3 resultados |
| Estado sin resultados | Correcto |
| Restablecimiento | 13 resultados |
| Visor y navegación con flechas | Correcto |
| Escape y restauración del foco | Correcto |
| Menú móvil y restauración del foco | Correcto |
| Imágenes rotas | 0 |
| Errores JavaScript | 0 |
| Desbordamiento horizontal, 1440/1024/390 | 0 px |
| Controles móviles menores de 44 px | 0 |

## Capturas

- `../../GranPoderWeb-Archivo/output/screenshots/memoria-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/memoria-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/memoria-390.png`
- `../../GranPoderWeb-Archivo/output/screenshots/memoria-visor-1440.png`

## Diferencias y pendientes

- La guía define jerarquía y función, pero no medidas definitivas; la escala sigue siendo provisional sin Figma.
- La retícula se amplió a 13 registros para demostrar búsqueda y filtrado real, manteniendo la composición de tres columnas del wireframe.
- No se desarrolló Multimedia.
- Se requiere revisión cultural antes de cualquier publicación.

## Visualización

Ejecutar `node dev/server.mjs` y abrir `http://localhost:4173/pages/memoria.html`.
