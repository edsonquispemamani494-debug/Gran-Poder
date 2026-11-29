# Validación de accesibilidad

- Lighthouse Accessibility obtuvo 100 en las ocho vistas. Axe cubrió WCAG 2.x A y AA en 24 escenarios de vistas y anchos. Se inspeccionaron también el diálogo del buscador y cinco fichas o visores abiertos.
- El primer Tab alcanzó el enlace «Saltar al contenido» con indicador visible en las ocho vistas. Se comprobó Escape y retorno del foco en el menú móvil, el buscador y los diálogos de contenido. Las flechas del buscador permiten pasar a un resultado.
- Se revisaron los encabezados principales, la presencia de alternativa textual, el uso de nombres accesibles y la preferencia de movimiento reducido. La secuencia de encabezados y los detalles por vista están en el registro técnico. Los elementos editoriales de aparición permanecen visibles con movimiento reducido.
- En el visor de Memoria, el pie de foto excedía el área reservada y se superponía con el antetítulo. Se dio una fila propia al crédito y se corrigió el color del antetítulo con un token existente. La repetición específica de axe pasó sin infracciones de contraste.

[Escenarios responsive](fase-3-5-validacion.json) · [Verificación de teclado, diálogos y carga](fase-3-5-pruebas-detalladas.json) · [Puntuaciones de Lighthouse](fase-3-5-rendimiento.md).

La evaluación usó Edge de escritorio con emulación de pantalla. Quedan pendientes un lector de pantalla real, dispositivos móviles físicos y revisión manual sistemática de contraste sobre cada recorte fotográfico. La puntuación automatizada cubre los controles evaluados y no certifica conformidad completa con WCAG.
