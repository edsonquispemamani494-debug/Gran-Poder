# Fase 3.2 — Rendimiento

Medición local Lighthouse móvil, servidor de desarrollo, 24 de noviembre de 2026. Los valores son evidencia del entorno auditado, no una promesa de producción.

| Vista | Rend. | Acces. | Buenas prácticas | SEO | FCP | LCP | CLS | TBT | Transferencia |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Inicio | 79 | 100 | 96 | 63 | 1,59 s | 3,68 s | 0 | 0 ms | 461 KB |
| Conoce | 89 | 100 | 96 | 63 | 1,53 s | 1,81 s | 0 | 0 ms | 181 KB |
| Danzas | 88 | 100 | 96 | 63 | 1,44 s | 2,33 s | 0 | 35 ms | 354 KB |
| Fraternidades | 89 | 100 | 96 | 63 | 1,60 s | 1,95 s | 0 | 0 ms | 235 KB |
| Vestimenta | 89 | 100 | 96 | 63 | 1,52 s | 1,96 s | 0 | 0 ms | 506 KB |
| Recorrido | 85 | 100 | 96 | 63 | 1,51 s | 2,87 s | 0 | 0 ms | 311 KB |
| Memoria | 89 | 100 | 96 | 63 | 1,59 s | 1,89 s | 0 | 38 ms | 389 KB |
| Multimedia | 89 | 100 | 96 | 63 | 1,51 s | 1,82 s | 0 | 0 ms | 425 KB |

## Correcciones y lectura

- Se añadieron 19 rendiciones WebP de 480 px. En Inicio el peso medido bajó de 1.033 KB a 461 KB y el LCP de 7,06 s a 3,68 s; la puntuación subió de 66 a 79.
- `srcset` se usa en las imágenes documentales estáticas y dinámicas.
- YouTube se crea bajo demanda y sin reproducción automática; Leaflet se limita a Recorrido.
- CLS fue 0 en las ocho vistas.
- El SEO 63 es intencional: todas las vistas conservan `noindex, nofollow` porque la publicación está bloqueada.
- El 96 de buenas prácticas incluye avisos del entorno local y la carga externa de Google Fonts.

Pendientes: autoalojar fuentes, definir caché/compresión del servidor final y generar cortes intermedios para las imágenes con ahorro residual alto. Los informes crudos están en `../../GranPoderWeb-Archivo/output/auditoria/lighthouse/` y el resumen numérico en `docs/fase-3-2-lighthouse.json`.
