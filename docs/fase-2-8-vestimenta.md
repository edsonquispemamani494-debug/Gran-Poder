# Fase 2.8 — Vestimenta y Bordado

## Alcance implementado

- Página responsive `pages/vestimenta.html` basada en el wireframe de Vestimenta y Bordado de la página 6 de la Guía Maestra.
- Hero editorial, navegación temática, bloque principal de vestimenta, galería horizontal de detalles y bloque documental sobre bordado y proceso artesanal.
- Visor ampliado con navegación mediante botones y flechas del teclado, cierre mediante Escape y retorno del foco.
- Navegación conectada desde Inicio, Conoce el Gran Poder, Danzas y Fraternidades.

## Decisiones documentales

La galería contiene siete fotografías auténticas con autoría y licencia verificadas. No se habilitaron filtros: aunque existen distintos tipos visuales, el número de registros por grupo no permite formar categorías culturales suficientemente amplias.

Las fichas mantienen `materials`, `techniques` y `symbolism` como `null`. La observación visual de una fotografía no se utiliza para afirmar una técnica, material o significado cultural.

## Fuente documental

Las tres síntesis sobre vestimenta, bordado festivo y trabajo en bastidor proceden de la publicación `Fiesta y Poder`, de la Fundación Cultural del Banco Central de Bolivia:

- Sección “Bordadores en el periodo actual”.
- Sección “Los trajes como portadores de elementos sagrados”.

La fuente se vincula desde la interfaz y se registra en `data/vestimenta.json`.

## Fotografías

Se reutilizaron tres imágenes ya verificadas del proyecto:

- Trajes de caporal brillantes — Carlillasa, CC BY-SA 4.0.
- Bailarín de morenada, Gran Poder — Carlillasa, CC BY-SA 4.0.
- Vestimenta de bailarina de Tinku — Manny Pardo, CC BY-SA 4.0.

Se descargaron y optimizaron cuatro imágenes adicionales:

- Detalle de bordado en traje de moreno — Carlillasa, CC BY-SA 4.0.
- Detalles con perlas de traje de moreno — Carlillasa, CC BY-SA 4.0.
- Green mask at Gran Poder — François Bianco, CC BY-SA 2.0.
- Detalle de la capa de un inca, Gran Poder — Carlillasa, CC BY-SA 4.0.

Cada fotografía dispone de versiones WebP de hasta 960 y 1920 px, punto focal, texto alternativo, URL de origen, licencia y colocación registrada.

## Interacciones y accesibilidad

- Galería con scroll-snap y controles anterior/siguiente.
- Navegación de galería con flechas izquierda/derecha.
- Visor nativo `dialog` con botón de cierre, fondo y Escape.
- Flechas izquierda/derecha dentro del visor.
- Retorno del foco al control que abrió la fotografía.
- Menú móvil con trampa de foco y Escape.
- Estados de foco visibles, áreas táctiles mínimas y `prefers-reduced-motion`.

## Pendientes

- Revisión especializada de materiales, técnicas y simbolismo por fotografía.
- Ampliación del archivo para justificar filtros documentales.
- Validación del contenido por responsables culturales y artesanos autorizados.
- Archivos originales de Figma para ajustes geométricos definitivos.

## Publicación

`publication.allowed` permanece en `false`. Prototipo local: no publicar.
