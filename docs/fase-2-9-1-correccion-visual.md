# Fase 2.9.1 — Corrección visual de Recorrido y Agenda

## Causa del espacio móvil

El espacio no procedía de un `min-height` ni de un contenedor vacío. En 390 px se acumulaban:

- `padding-block: var(--space-9)` en toda la sección de agenda;
- una tarjeta concebida para escritorio;
- cuatro campos provisionales apilados verticalmente;
- el margen previo al panel de trazabilidad.

La suma convertía el estado sin actividades en un módulo innecesariamente alto.

## Corrección

- Se sustituyeron los cuatro campos vacíos por una única tarjeta compacta.
- La tarjeta incorpora icono de calendario, el mensaje “Programación oficial pendiente”, explicación breve y criterio de incorporación futura.
- En móvil, el espaciado vertical de la sección se redujo de `var(--space-9)` a `var(--space-7)`.
- Se mantuvo el enlace a los datos y fuentes.
- El aviso documental del mapa se acotó entre el control de zoom y el borde derecho para evitar superposiciones.
- No se añadieron eventos, rutas ni marcadores.

## Fuente municipal 2026

Se reemplazó el enlace genérico de archivo por el artículo directo del Gobierno Autónomo Municipal de La Paz:

`https://lapaz.bo/alcaldia-pondra-a-punto-recorrido-para-que-entrada-del-gran-poder-sea-una-fiesta-sensacional-reactive-la-economia-y-el-animo-de-los-pacenos/`

La fuente confirma un antecedente textual de 2026, pero no ofrece geometría oficial reutilizable. Por ello continúa fuera del mapa y no se presenta como recorrido futuro.

`publication.allowed` permanece en `false`.

## Validación

| Prueba | 1440 px | 1024 px | 390 px |
|---|---:|---:|---:|
| Desbordamiento horizontal | 0 px | 0 px | 0 px |
| Altura del estado vacío | 202 px | 202 px | 384 px |
| Espacio entre trazabilidad y footer | 80 px | 80 px | 48 px |
| Aviso del mapa superpuesto al zoom | No | No | No |
| Teselas OSM cargadas | 20 | 12 | 9 |
| Errores JavaScript | 0 | 0 | 0 |

Capturas actualizadas:

- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/recorrido-390.png`
