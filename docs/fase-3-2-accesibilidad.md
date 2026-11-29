# Fase 3.2 — Accesibilidad

## Alcance ejecutado

- 8 vistas × 3 anchos: 1440, 1024 y 390 px.
- axe-core en 24 escenarios.
- Recorrido de teclado y comprobación de foco visible.
- Apertura y cierre con Escape de menús, buscador y visores; restauración de foco.
- Semántica, encabezados, idioma, textos alternativos, nombres accesibles, controles táctiles y ausencia de IDs duplicados.
- `prefers-reduced-motion`: coincidencia activa, desplazamiento automático y ningún elemento de aparición oculto.

## Resultados

| Control | Resultado |
|---|---|
| Infracciones automáticas axe | 0 |
| Escenarios con foco invisible en recorrido probado | 0 |
| Imágenes locales rotas | 0 |
| Imágenes sin texto alternativo | 0 |
| Saltos de jerarquía de encabezados | 0 |
| Desbordamientos horizontales | 0 |
| Lighthouse Accessibility | 100/100 en las 8 vistas |
| Buscador global | Flechas, estado vacío, Escape y restauración de foco correctos |
| Diálogos/visores | Apertura, Escape y restauración de foco correctos |

axe marcó como “incomplete” la comprobación de contraste en las 24 vistas por textos sobre imágenes o degradados. Se revisaron visualmente y se corrigieron los tres contrastes medibles que sí incumplían. Esta categoría requiere siempre confirmación humana.

## No completado

- No se dispuso de lector de pantalla real (NVDA, JAWS, VoiceOver o TalkBack).
- No se realizó prueba con usuarios con discapacidad.
- La revisión de contraste sobre cada posible recorte fotográfico debe repetirse cuando cambie la selección final.

Por ello, el resultado es una conformidad técnica preliminar, no una certificación WCAG.
