# Fase 2.4 - Mejora visual y animaciones

## Alcance

Se incorporó movimiento al Inicio sin modificar su arquitectura, orden, proporciones, paleta o tipografías. No se añadieron páginas internas, fotografías, datos culturales, rutas ni dependencias de producción.

## Animaciones implementadas

| Región | Comportamiento | Duración aproximada | Ejecución |
|---|---|---:|---|
| Hero | Aparición escalonada de eyebrow, título, lema, descripción, acciones, medio e indicadores | 820 ms por elemento | Una vez al cargar |
| Adorno GP | Entrada sutil con traslación, rotación y escala mínimas | 900 ms | Una vez al cargar |
| Tarjetas | Revelado escalonado al entrar en pantalla | 680 ms + 75 ms de desfase | Una vez |
| Tarjetas | Elevación de 4 px, zoom fotográfico de 1.045 y avance de flecha | 260-620 ms | Hover disponible |
| Tarjetas | Reducción de escala a 0.985 | 160-260 ms | Pulsación |
| Patrimonio | Revelado editorial independiente de texto y medio; ajuste progresivo del recorte | 680 ms | Una vez |
| Agenda | Aparición progresiva de encabezado y filas | 680 ms | Una vez |
| Recorrido | Aparición progresiva de encabezado y mapa provisional | 680 ms | Una vez |
| Desplegables móviles | Apertura breve de contenido e indicador rotatorio | 480 ms | Al abrir |
| Navegación desktop | Indicador dorado y transición del estado | 260 ms | Hover/foco |
| Menú móvil | Fundido del fondo y entrada lateral del panel | 320-360 ms | Abrir/cerrar |
| Botones | Elevación, sombra, respuesta de presión y desplazamiento de flecha | 160-260 ms | Hover/pulsación |
| Footer | Subrayado dorado y desplazamiento mínimo | 260 ms | Hover/foco |

## Implementación técnica

- CSS transitions y keyframes con `transform` y `opacity`.
- `IntersectionObserver` para revelados de una sola ejecución.
- Sin GSAP ni dependencias externas de producción.
- Los estilos iniciales de animación solo se activan después de que JavaScript añade `motion-enabled`; si JavaScript falla, el contenido permanece visible.
- Con `prefers-reduced-motion: reduce`, no se activa el sistema de revelado, el desplazamiento suave se deshabilita y las transiciones globales se reducen.
- En dispositivos sin hover se anulan las transformaciones dependientes del cursor; las tarjetas conservan respuesta de pulsación y navegación nativa.

## Validación

| Prueba | 1440 | 1024 | 390 |
|---|---|---|---|
| Overflow horizontal | No | No | No |
| Elementos del hero animados | 7 | 7 | 7 |
| Cruce GP/título, lema o CTA | No | No | No |
| Revelados visibles tras scroll | 13/13 | 13/13 | 10/13* |
| Hover de tarjeta verificable | Sí | Sí | Sí** |
| Controles del mapa deshabilitados | Sí | Sí | Sí |
| Objetivos visibles menores de 44 px | 0 | 0 | 0 |
| Errores JavaScript | 0 | 0 | 0 |
| Footer visible | Sí | Sí | Sí |

\* En móvil, tres elementos pertenecen a los módulos Patrimonio y Agenda cerrados. Al abrir Patrimonio, texto y medio se revelaron correctamente.

\** Verificación automatizada con puntero. En una pantalla táctil real el diseño usa la respuesta de pulsación y no depende del hover.

El menú móvil se verificó en 1024 y 390 px: abre con foco en Cerrar, vuelve inerte el fondo, cierra con Escape, restaura el foco y elimina el estado inerte. La simulación de movimiento reducido confirmó cero elementos ocultos por el sistema de animación.

## Recursos provisionales sin cambios

- Fotografías documentales autorizadas.
- Logotipo oficial; `GP` continúa identificado como temporal.
- Iconos definitivos de categorías.
- Tipografía manuscrita original del lema.
- Agenda oficial verificada.
- Recorrido, ubicaciones y mapa interactivo.
- Fuentes, licencias y créditos documentales.

## Evidencias

- `../../GranPoderWeb-Archivo/output/screenshots/inicio-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/inicio-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/inicio-390.png`
- `../../GranPoderWeb-Archivo/output/demos/fase-2-4-animaciones.gif`
