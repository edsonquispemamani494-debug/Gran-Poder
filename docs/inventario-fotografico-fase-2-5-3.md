# Inventario fotográfico — Fase 2.5.3

Fecha de consulta: **20 de noviembre de 2026**. Estado de publicación: **no autorizado**.

## Resultado

- 9 fotografías auténticas con licencia verificada integradas en 12 ubicaciones de Inicio y «Conoce el Gran Poder».
- 2 fotografías adicionales verificadas y optimizadas como reserva local, todavía sin ubicación visual.
- Todas las imágenes proceden de fichas de Wikimedia Commons que identifican autoría, origen y licencia.
- Se conservaron los placeholders de línea de tiempo, Fe, Devoción y Promesas porque no se encontró material suficientemente específico que permitiera asignarlo sin introducir una interpretación documental.
- No se utilizaron imágenes generadas por IA ni material atribuido a otra festividad.

## Inventario por destino

| Destino | Archivo base | Autor | Licencia | Estado |
|---|---|---|---|---|
| Inicio · Hero | `morenada-gran-poder-2014` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Inicio · Historia | `gran-poder-2011` | Senorhorst Jahnsen | CC BY 2.0 | Integrada |
| Inicio · Danzas | `caporales-gran-poder-2017` | Cahuana Ordoño Ruddy | CC BY-SA 4.0 | Integrada |
| Inicio · Fraternidades | `mujeres-percusionistas-gran-poder-2023` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Inicio · Vestimenta y Bordado | `trajes-caporal-gran-poder-2023` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Inicio · Recorrido y Agenda | `platilleros-gran-poder-2023` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Inicio · Memoria | `imagen-senor-gran-poder-2010` | Mrduranch | CC BY-SA 3.0 | Integrada |
| Inicio · Patrimonio vivo | `bailarin-morenada-gran-poder-2014` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Conoce · Hero | `cholas-gran-poder-2014` | Carlillasa | CC BY-SA 4.0 | Integrada |
| Conoce · Historia | `gran-poder-2011` | Senorhorst Jahnsen | CC BY 2.0 | Reutilizada |
| Conoce · Patrimonio cultural | `morenada-gran-poder-2014` | Carlillasa | CC BY-SA 4.0 | Reutilizada |
| Conoce · Iglesia | `imagen-senor-gran-poder-2010` | Mrduranch | CC BY-SA 3.0 | Reutilizada |

## Pendientes documentales

| Sección | Necesidad | Motivo del placeholder |
|---|---|---|
| Conoce · Línea de tiempo (4 hitos) | Fotografías fechadas y asociadas a acontecimientos verificados | Aún no existen hitos documentales aprobados a los que vincular una imagen |
| Conoce · Fe | Fotografía devocional con contexto, crédito y consentimiento aplicable | La licencia por sí sola no acredita el contexto narrativo requerido |
| Conoce · Devoción | Fotografía de una práctica documentada y correctamente descrita | Falta fuente contextual y validación editorial |
| Conoce · Promesas | Serie fotográfica con autorización y atribución | Faltan testimonios, consentimiento y contexto comunitario |

## Registro técnico

Los metadatos completos, URL original, licencia, archivos locales y estado de verificación están en [`data/photo-credits.json`](../data/photo-credits.json). Los cuatro recursos utilizados por «Conoce el Gran Poder» también están registrados en [`data/gran-poder.json`](../data/gran-poder.json). `publication.allowed` permanece en `false`.

Cada fotografía se guardó en WebP en variantes de 960 y 1920 píxeles, se sirve mediante `srcset`, reserva dimensiones intrínsecas para evitar saltos de maquetación y usa un punto focal configurable mediante `--media-position`.
