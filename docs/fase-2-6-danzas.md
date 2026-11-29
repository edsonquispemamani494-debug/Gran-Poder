# Fase 2.6 - Página Danzas

Fecha de revisión: 20 de noviembre de 2026. Estado: prototipo local, no autorizado para publicación.

## Estructura implementada

La página conserva la jerarquía del wireframe de Danzas de la Guía Maestra:

1. Header global con Danzas como sección activa.
2. Hero editorial con texto a la izquierda y fotografía documental a la derecha.
3. Barra de búsqueda y filtro.
4. Rejilla de seis fichas.
5. Bloque documental y footer global.

Se añadieron fichas accesibles en diálogo para Morenada, Caporales, Tinku, Kullawada, Llamerada y Diablada. Estos nombres están documentados en la Guía Maestra; no se añadieron otras danzas ni clasificaciones culturales.

## Interacciones

- Búsqueda instantánea por nombre.
- Filtro por año del registro fotográfico; se identifica expresamente que el año no corresponde al origen ni a una clasificación de la danza.
- Botón de limpieza de filtros.
- Ficha modal accesible con retorno del foco, cierre mediante Escape y cierre por botón.
- Menú móvil con trampa y restauración del foco.
- Revelado progresivo, hover y microinteracciones compatibles con `prefers-reduced-motion`.

## Estado documental

Las seis fotografías tienen autoría y licencia verificadas. Las descripciones, historia, personajes y vestimenta permanecen como `null` en `data/danzas.json` y se presentan visualmente como pendientes. No se incorporaron afirmaciones culturales sin fuente.

`publication.allowed` permanece en `false`.

## Fotografías nuevas

| Danza | Autor | Registro | Licencia | Fuente |
|---|---|---:|---|---|
| Tinku | Manny Pardo | 2024 | CC BY-SA 4.0 | Wikimedia Commons |
| Kullawada | Cahuana Ordoño Ruddy | 2017 | CC BY-SA 4.0 | Wikimedia Commons |
| Llamerada | Cahuana Ordoño Ruddy | 2017 | CC BY-SA 4.0 | Wikimedia Commons |
| Diablada | Eucas | 2015 | CC BY-SA 4.0 | Wikimedia Commons |

Morenada y Caporales reutilizan recursos verificados en la Fase 2.5.3. Los metadatos completos están centralizados en `data/photo-credits.json`.

## Pendientes

- Fuentes institucionales para la descripción e historia de cada danza.
- Documentación verificada de personajes y vestimenta.
- Revisión cultural y comunitaria antes de habilitar publicación.
- Archivo original de Figma para una comparación geométrica exacta; la implementación usa las proporciones verificables del PDF.
