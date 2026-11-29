# Comparación visual - Fase 2.3

## Referencias

- Página 7 de la Guía Maestra: dirección visual principal de Inicio.
- Página 6 de la Guía Maestra: jerarquía estructural.
- `docs/ficha-tecnica-visual-fase-2-1.md`: baseline provisional para 1440, 1024 y 390 px.

## Coincidencias estructurales verificadas

- Orden: header, hero, seis accesos, patrimonio, agenda, recorrido y footer.
- Desktop 1440: seis tarjetas en una fila; Patrimonio en dos columnas; Agenda y Recorrido en paralelo.
- Tablet 1024: tarjetas 3 × 2; Patrimonio en dos columnas; Agenda y Recorrido apilados.
- Móvil 390: tarjetas 2 × 3; Patrimonio y Agenda plegados inicialmente; Recorrido visible; footer compacto en dos columnas.
- Hero con texto a la izquierda y región documental a la derecha en desktop/tablet.
- Hero móvil con recorte vertical, CTA principal y paginación visual.
- Paleta oficial y tipografías del sistema de diseño.
- Fondo mayoritariamente marfil, granate como identidad y oro en el CTA principal.

## Dimensiones resultantes de control

| Viewport | Alto total | Filas de tarjetas | Patrimonio | Agenda | Recorrido |
|---|---:|---:|---|---|---|
| 1440 px | 2277 px | 1 | Visible | Visible | Paralelo a Agenda |
| 1024 px | 3106 px | 2 | Visible | Visible | Apilado |
| 390 px | 2279 px | 3 | Plegado | Plegado | Visible |

Estas alturas son resultados del contenido provisional, no valores definitivos de Figma.

## Diferencias pendientes respecto a la referencia

1. Todas las fotografías son placeholders técnicos; no se reutilizaron las imágenes del PDF.
2. La marca `GP` es una identidad temporal y no sustituye el logotipo oficial.
3. Los iconos de accesos son iniciales provisionales; faltan los iconos lineales definitivos.
4. Playfair Display Italic aproxima la frase manuscrita; la familia original no está identificada.
5. El buscador se representa como acceso deshabilitado hasta implementar la búsqueda global.
6. Agenda no contiene fechas, ubicaciones ni horarios sin verificar.
7. El mapa no contiene rutas ni marcadores; conserva únicamente el espacio y controles visuales futuros.
8. El recorte del hero, los radios, sombras y espaciados siguen siendo estimados sin Figma.
9. La referencia desktop está rotulada como 1920 px; esta implementación es una adaptación aprobada a 1440 px.
10. El footer tablet no está definido con suficiente precisión en el PDF; se aplicó una composición documental responsive.
11. No se implementaron animaciones de hero, aparición, carrusel o transición.

## Pruebas

- Sin desbordamiento horizontal en 1440, 1024 y 390 px.
- Un único H1.
- Sin errores JavaScript de página.
- Sin objetivos interactivos visibles menores de 44 × 44 px.
- Menú desktop visible solo en 1440.
- Menú móvil visible en 1024 y 390.
- Apertura del menú con foco en Cerrar.
- Fondo marcado como `inert` y `aria-hidden` mientras el diálogo está abierto.
- Cierre mediante Escape, restauración del foco y restauración del contenido principal.
- Patrimonio y Agenda abren mediante teclado/control nativo en móvil.
- `prefers-reduced-motion` reduce las transiciones básicas.
