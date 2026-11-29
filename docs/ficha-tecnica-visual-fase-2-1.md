# Ficha técnica visual - Fase 2.1

## 1. Alcance y fuente

Esta ficha define la base visual de Inicio para las resoluciones de control de 1440, 1024 y 390 px. La referencia principal es la página 7 de `GUIA_MAESTRA_PRODUCCION_WEB_GRAN_PODER.pdf`; la arquitectura se conserva según las páginas 5 y 6.

Concepto rector: **Más allá de la entrada**.

Esta fase no incluye maquetación, animaciones ni contenido documental final.

## 2. Convención de certeza

| Estado | Significado |
|---|---|
| Confirmado | Valor escrito explícitamente en la guía. Puede convertirse en token definitivo. |
| Estimado | Valor derivado proporcionalmente del raster de 1536 × 1024 px incrustado en la página 7. Se usa como baseline provisional. |
| Pendiente Figma | No puede fijarse con precisión sin el archivo original, sus frames o exportaciones limpias. |

Las alturas de sección son objetivos visuales, no alturas rígidas. El contenido deberá poder crecer sin recortes.

## 3. Recursos revisados

- El workspace no contiene recursos de producción.
- Disponible: guía maestra en PDF.
- No disponibles: Figma, exports 1440/1024/390, logo vectorial, mockup original, wireframes originales, `design_tokens.css`, fotografías finales, datos, créditos y ZIP descrito por la guía.
- Los documentos adicionales ubicados en Descargas no se consideran parte autorizada del proyecto.

## 4. Sistema visual confirmado

### 4.1 Colores

| Token | Valor | Uso principal | Estado |
|---|---:|---|---|
| `color-brand-primary` | `#72142A` | Identidad, header/footer y encabezados | Confirmado |
| `color-action` | `#C51F3A` | Acciones y CTA secundarios | Confirmado |
| `color-highlight` | `#E7A928` | CTA principal y destacados | Confirmado |
| `color-category-blue` | `#174D9B` | Categorías | Confirmado |
| `color-category-turquoise` | `#009C9A` | Categorías y acentos | Confirmado |
| `color-category-magenta` | `#C52C78` | Detalle cultural | Confirmado |
| `color-surface` | `#FFF5E5` | Fondo marfil | Confirmado |
| `color-text` | `#212121` | Texto principal | Confirmado |
| `color-white` | `#FFFFFF` | Texto sobre fondos oscuros y superficies | Confirmado por composición |

Regla confirmada: 60-70 % de la superficie debe permanecer en marfil/blanco. No se usarán todos los acentos con igual intensidad en una pantalla.

### 4.2 Tipografía

| Token | Familia/peso | Uso | Estado |
|---|---|---|---|
| `font-editorial` | Playfair Display | Títulos editoriales y frases patrimoniales | Confirmado |
| `font-ui` | Montserrat | Navegación, UI, filtros, tarjetas y texto | Confirmado |
| `weight-regular` | 400 | Texto general | Confirmado conceptualmente |
| `weight-semibold` | 600 | Botones y subtítulos | Confirmado en página 7 |
| `weight-extrabold` | 800 | Títulos principales | Confirmado en página 7 |

La frase manuscrita del mockup no tiene una familia identificada. Hasta recibir Figma se representará con Playfair Display Italic como aproximación técnica, sin convertirla en decisión final.

### 4.3 Escala tipográfica provisional

| Uso | 1440 px | 1024 px | 390 px | Estado |
|---|---:|---:|---:|---|
| Hero H1 | 64-72 px / 0.95-1.0 | 48-56 px / 1.0 | 42-48 px / 0.98-1.05 | Estimado |
| Frase hero | 40-48 px | 32-38 px | 26-32 px | Estimado; familia pendiente |
| Título de sección | 36-40 px | 30-34 px | 26-30 px | Estimado |
| Título de módulo | 24-28 px | 22-26 px | 18-22 px | Estimado |
| Texto general | 17-18 px / 1.5 | 16-17 px / 1.5 | 16 px / 1.5 | Estimado |
| Navegación | 14-15 px | No visible como menú completo | No visible como menú completo | Estimado |
| Botones | 14-16 px / 600 | 14-15 px / 600 | 14 px / 600 | Estimado |
| Metadatos | 13-14 px | 13-14 px | 12-13 px | Estimado |

Los tamaños, tracking y saltos exactos requieren inspeccionar los estilos del archivo Figma.

## 5. Tokens espaciales provisionales

Se adopta una escala base de 4 px con ritmo predominante de 8 px.

| Token | Valor provisional | Estado |
|---|---:|---|
| `space-1` | 4 px | Estimado |
| `space-2` | 8 px | Estimado |
| `space-3` | 12 px | Estimado |
| `space-4` | 16 px | Estimado |
| `space-5` | 24 px | Estimado |
| `space-6` | 32 px | Estimado |
| `space-7` | 48 px | Estimado |
| `space-8` | 64 px | Estimado |
| `space-9` | 80 px | Estimado |
| `space-10` | 96 px | Estimado |

### Radios

| Token | Valor provisional | Aplicación | Estado |
|---|---:|---|---|
| `radius-sm` | 8 px | Controles pequeños | Estimado |
| `radius-md` | 12 px | Tarjetas y filas | Estimado |
| `radius-lg` | 16 px | Paneles y medios | Estimado |
| `radius-xl` | 24 px | Imágenes editoriales | Estimado |
| `radius-pill` | 999 px | Botones y chips | Confirmado por forma; valor técnico |

Los recortes diagonales y orgánicos de la sección patrimonial son rasgos compositivos confirmados, pero su geometría precisa queda pendiente de Figma.

## 6. Breakpoints y contenedores

| Rango | Comportamiento | Estado |
|---|---|---|
| 360-430 px | Móvil; referencia 390 px | Confirmado |
| 431-767 px | Transición móvil amplia | Propuesto |
| 768-1199 px | Tablet; referencia 1024 px | Derivado de la guía |
| 1200 px o más | Desktop; referencia 1440 px | Propuesto para conservar 1024 como tablet |

| Token | 1440 px | 1024 px | 390 px | Estado |
|---|---:|---:|---:|---|
| Gutter exterior | 48 px | 24 px | 16 px | Estimado |
| Ancho útil | 1344 px | 976 px | 358 px | Derivado de gutter provisional |
| Gap principal | 24 px | 20-24 px | 12-16 px | Estimado |
| Separación vertical de secciones | 64-80 px | 48-64 px | 32-48 px | Estimado |

En pantallas superiores a 1440 px se deberá usar un contenedor máximo pendiente de confirmar en Figma; la composición no debe estirarse indefinidamente.

## 7. Ficha por resolución

### 7.1 Desktop - 1440 px

| Región | Medida/proporción provisional | Composición | Certeza |
|---|---|---|---|
| Header | 88-100 px de alto | Logo a la izquierda; navegación y búsqueda a la derecha | Estimado |
| Logo | 190-210 × 44-56 px | Mantener área despejada | Estimado; arte pendiente |
| Hero | 540-570 px de alto; relación aprox. 2.5-2.7:1 | Imagen completa, texto en tercio izquierdo, personaje a la derecha | Estimado |
| Bloque de texto hero | 36-42 % del ancho útil | Eyebrow, H1, frase, descripción y CTA | Estimado |
| Accesos rápidos | 6 columnas | Una fila; Historia, Danzas, Fraternidades, Vestimenta, Recorrido, Memoria | Confirmado por composición |
| Tarjeta de acceso | ~210-214 px de ancho; 250-280 px de alto | Imagen superior y bloque cromático inferior | Estimado |
| Gap entre tarjetas | 16 px | Uniforme | Estimado |
| Sección patrimonio | 2 columnas, aprox. 42/58 | Texto a la izquierda; fotografía protagonista a la derecha | Estimado |
| Altura patrimonio | 320-360 px visuales | Contenido flexible | Estimado |
| Agenda + recorrido | 2 columnas, aprox. 1/1; gap 24 px | Agenda izquierda; mapa derecha | Confirmado por composición; medidas estimadas |
| Columna | ~660 px | Dentro del ancho útil de 1344 px | Calculado con gutter/gap provisional |
| Fila de agenda | 72-88 px | Fecha, título, ubicación, horario y acceso | Estimado |
| Mapa | 320-360 px de alto | Ruta, marcadores, zoom y CTA superpuesto | Estimado |
| Footer | 140-170 px de alto | Marca + tres grupos informativos + redes | Estimado |

### 7.2 Tablet - 1024 px

| Región | Medida/proporción provisional | Composición | Certeza |
|---|---|---|---|
| Header | 88-104 px de alto | Logo; búsqueda; hamburger | Estimado |
| Hero | 500-550 px de alto | Texto a la izquierda; personaje a la derecha; CTA y paginación | Estimado |
| Accesos rápidos | 3 columnas × 2 filas | Orden idéntico a desktop | Confirmado por composición |
| Tarjeta de acceso | ~314 px de ancho; 290-330 px de alto | Imagen y bloque cromático | Calculado/estimado |
| Sección patrimonio | 2 columnas, aprox. 65/35 | Texto principal e imagen de iglesia | Estimado |
| Agenda | Una columna completa | Resumen o primera actividad visible | Confirmado por composición |
| Recorrido | Debajo de agenda, una columna | Mapa ancho con CTA inferior | Confirmado por composición |
| Mapa | 360-430 px de alto | Controles táctiles de 44 px mínimo | Estimado |
| Footer | Composición compacta pendiente | La lámina solo muestra un cierre decorativo; debe conservarse el footer documental | Pendiente Figma |

### 7.3 Móvil - 390 px

| Región | Medida/proporción provisional | Composición | Certeza |
|---|---|---|---|
| Header | 72-80 px de alto | Logo compacto; búsqueda; hamburger | Estimado |
| Logo | 132-152 × 34-42 px | Sin subtítulos ilegibles | Estimado; arte pendiente |
| Hero | 380-410 px de alto | Imagen vertical/crop, texto y CTA; sin descripción extensa | Estimado |
| CTA hero | 44-48 px de alto | Ancho según contenido; área táctil mínima 44 px | Estimado + accesibilidad confirmada |
| Accesos rápidos | 2 columnas × 3 filas | Orden idéntico | Confirmado por composición |
| Tarjeta de acceso | ~173 px de ancho; 145-165 px de alto | Versión compacta | Calculado/estimado |
| Gap de tarjetas | 12 px | Uniforme | Estimado |
| Patrimonio | Encabezado plegable | Contenido expandible; el mockup lo muestra cerrado | Confirmado por composición |
| Agenda | Encabezado plegable | El mockup lo muestra cerrado | Confirmado por composición |
| Recorrido | Encabezado + mapa visible | El mockup lo muestra abierto | Confirmado por composición |
| Mapa | 240-290 px de alto | CTA debajo o superpuesto sin tapar controles | Estimado |
| Footer | 150-190 px de alto | Marca, divisor y redes centradas | Estimado |

## 8. Composición vertical de Inicio

Orden inalterable:

1. Header.
2. Hero principal.
3. Accesos rápidos.
4. Patrimonio vivo.
5. Agenda de la festividad.
6. Recorrido de la Entrada.
7. Footer documental.

En desktop, Agenda y Recorrido comparten fila. En tablet se apilan. En móvil, Patrimonio y Agenda se presentan como módulos plegables y Recorrido permanece destacado según la referencia.

## 9. Proporciones de medios

| Medio | Proporción provisional | Estado |
|---|---:|---|
| Hero desktop | 2.5-2.7:1 | Estimado |
| Hero tablet | 1.8-2.0:1 | Estimado |
| Hero móvil | 0.95-1.05:1 | Estimado |
| Imagen superior de tarjeta desktop/tablet | 4:3 aprox. | Estimado |
| Imagen superior de tarjeta móvil | 2:1 aprox. | Estimado |
| Imagen patrimonio desktop | 16:7 a 16:8 | Estimado |
| Imagen patrimonio tablet | 4:3 aprox. | Estimado |
| Mapa desktop/tablet | 16:8 a 16:9 | Estimado |
| Mapa móvil | 4:3 aprox. | Estimado |

El `object-position` exacto de cada fotografía deberá definirse con el contenido documental real y compararse con la composición aprobada.

## 10. Medidas que requieren Figma

- Frames originales de 1920/1024/390 y adaptación aprobada a 1440.
- Alturas exactas de header, hero y secciones.
- Ancho máximo del contenedor.
- Grid, columnas, gutters y gaps exactos.
- Tamaños, line-height, tracking y pesos reales.
- Familia exacta de la frase manuscrita.
- Dimensiones del logo y su área de seguridad.
- Radios, bordes, sombras y opacidades.
- Geometría de recortes decorativos.
- Patrón cultural, divisores e iconos originales.
- Estados hover, focus, active, opened y disabled.
- Composición definitiva del footer tablet.
- Posición focal de fotografías en cada breakpoint.

## 11. Condiciones para la siguiente fase

- La maquetación no deberá comenzar hasta aprobar esta ficha como baseline provisional.
- Los valores estimados podrán convertirse en definitivos únicamente tras comparación con Figma o exportaciones originales.
- Las imágenes del mockup no podrán incorporarse como contenido documental final.
- El plan de animaciones aprobado se conserva, pero se aplicará solo después de aprobar la versión estática.
- La publicación deberá bloquearse mientras existan placeholders o recursos sin créditos.
