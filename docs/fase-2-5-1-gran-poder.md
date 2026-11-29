# Fase 2.5.1 - Conoce el Gran Poder

## Página implementada

`pages/gran-poder.html`

La página reutiliza el header, footer, paleta, tipografías, contenedores, botones, foco visible, menú móvil y sistema de movimiento de las fases anteriores.

## Secciones

1. Hero editorial: El Gran Poder, con estado documental visible.
2. Navegación temática fija: Historia, Patrimonio cultural, Fe y devoción, Promesas e Iglesia.
3. Historia: composición imagen/texto para Origen y evolución.
4. Línea de tiempo: cuatro hitos preparados, sin fechas ni acontecimientos inventados.
5. Patrimonio cultural: bloque destacado granate con recursos documentales pendientes.
6. Fe y devoción: dos tarjetas editoriales con medios acreditables.
7. Promesas y celebraciones: área de texto, testimonio y serie fotográfica.
8. Iglesia: fotografía, información histórica, ubicación e información práctica pendientes.
9. Footer documental.

## Comparación con el wireframe

### Coincidencias

- Header global con marca, navegación, búsqueda pendiente y menú responsive.
- Banner de página con título “El Gran Poder” y subtítulo patrimonial.
- Navegación temática inmediatamente después del hero.
- Bloque principal “Origen y evolución” con fotografía a la izquierda y texto a la derecha en escritorio.
- Línea de tiempo de cuatro elementos.
- Footer global organizado por áreas.
- Orden y jerarquía estructural del wireframe de Historia.

### Diferencias justificadas

- El wireframe muestra tres pestañas resumidas; la implementación presenta cinco anclas porque la arquitectura aprobada exige Historia, Patrimonio cultural, Fe y devoción, Promesas e Iglesia.
- El wireframe es una vista compacta en escala de grises. La implementación desarrolla una página editorial continua con la dirección visual, colores y tipografías aprobados.
- Fe, Promesas e Iglesia se desarrollan como secciones completas para cumplir la arquitectura, en lugar de permanecer como pestañas sin avance visual.
- Todo dato histórico, fecha, testimonio, ubicación o crédito no disponible se presenta como pendiente; no se incorporaron afirmaciones provisionales.
- Las medidas, recortes y posiciones siguen siendo aproximaciones mientras no exista el Figma original.

## Responsive y accesibilidad

| Prueba | 1440 | 1024 | 390 |
|---|---|---|---|
| Overflow horizontal | No | No | No |
| Secciones implementadas | 5 | 5 | 5 |
| Revelados ejecutados | 17/17 | 17/17 | 17/17 |
| Hero sin cruces de texto | Sí | Sí | Sí |
| Figuras con área de crédito | 100 % | 100 % | 100 % |
| Objetivos visibles menores de 44 px | 0 | 0 | 0 |
| Errores JavaScript | 0 | 0 | 0 |
| Footer visible | Sí | Sí | Sí |

- Un solo `h1` y jerarquía semántica de secciones.
- Menú móvil probado con foco inicial, fondo inerte, Escape y restauración del foco.
- Navegación temática actualizada mediante `IntersectionObserver` y `aria-current="location"`.
- Con movimiento reducido no se oculta contenido y el desplazamiento vuelve a `auto`.
- Los contenedores fotográficos usan `object-fit: cover` y `--media-position` configurable.

## Navegación desde Inicio

- Header “El Gran Poder” → página interna.
- Tarjeta “Historia” → `#historia`.
- CTA de Patrimonio vivo → `#patrimonio`.
- Enlaces del footer → Historia, Patrimonio cultural y Fe y devoción.

## Recursos pendientes

- Logotipo oficial.
- Fotografías históricas, patrimoniales, devocionales y de la iglesia.
- Autorías, consentimientos, licencias y textos alternativos definitivos.
- Cronología con fechas, hitos y fuentes verificadas.
- Fuentes institucionales sobre patrimonio.
- Testimonios autorizados.
- Historia, dirección, horarios y datos oficiales de la iglesia.
- Iconos y recursos decorativos originales del diseño.
- Archivo Figma para validar medidas y recortes exactos.
