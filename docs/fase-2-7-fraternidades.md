# Fase 2.7 — Fraternidades

## Alcance implementado

- Página responsive `pages/fraternidades.html` basada en el wireframe de Fraternidades de la página 6 de la Guía Maestra.
- Hero editorial, buscador, ordenamiento, filtro por estado documental, lista horizontal de registros y fichas accesibles.
- Navegación enlazada desde Inicio, Conoce el Gran Poder y Danzas.
- Reutilización del sistema visual, header, footer, estados de foco y movimiento reducido.

## Criterio documental

La interfaz no representa una lista oficial completa. Se integraron únicamente tres registros respaldados por fotografías con licencia verificable:

1. **Fraternidad Diablada Eucaliptus La Paz del Gran Poder**: identidad institucional registrada en la fuente fotográfica.
2. **Registro visual de fraternidad de Morenada**: la fuente describe una fraternidad de Morenada, pero no consigna su nombre institucional.
3. **Registro visual de Caporales**: la fotografía documenta la danza en la festividad, pero no acredita una afiliación institucional.

Por esta razón, los únicos filtros habilitados son búsqueda textual y estado documental. No se incorporaron categorías culturales ni clasificaciones no verificadas.

## Datos pendientes

- Directorio oficial o fuente institucional exhaustiva de fraternidades.
- Fechas de fundación.
- Número de integrantes.
- Historia, trayectoria y participaciones.
- Identificación institucional de los registros visuales de Morenada y Caporales.

Estos campos permanecen como `null` o listas vacías en `data/fraternidades.json`. La publicación sigue bloqueada con `publication.allowed: false`.

## Registro fotográfico

Autor, año, licencia, URL de origen, archivos locales, texto alternativo y punto focal están registrados en `data/fraternidades.json` y `data/photo-credits.json`.

Las tres fotografías utilizan licencia CC BY-SA 4.0 y proceden de Wikimedia Commons. La selección no se presenta como representativa de todas las fraternidades.

## Interacciones y accesibilidad

- Búsqueda por nombre o referencia de danza.
- Filtro por estado documental con `aria-pressed`.
- Orden documental o alfabético.
- Conteo de resultados anunciado mediante región viva.
- Fichas en diálogo nativo, cierre por botón, fondo y Escape, con retorno del foco.
- Menú móvil con trampa de foco, cierre por Escape y retorno del foco.
- Áreas táctiles mínimas de 44 px, foco visible y alternativa `prefers-reduced-motion`.

## Estado de publicación

Prototipo local. No publicar.
