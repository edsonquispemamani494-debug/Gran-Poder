# Correcciones Fase 2.3 - Inicio

## Alcance

Correcciones limitadas a hero móvil, preparación de tarjetas, footer móvil y controles provisionales. No se añadieron animaciones, páginas internas ni contenido documental.

## 1. Hero móvil

- El elemento decorativo `GP` se redujo a un marco de 9 rem y se desplazó al borde superior derecho.
- El halo decorativo se redujo a 7.5 rem.
- Se reforzó el gradiente granate detrás del texto.
- Se mantuvo el título, lema y CTA en primer plano.
- La validación geométrica confirma que el elemento decorativo no cruza las cajas reales de texto del título, lema o CTA en 390 px.

## 2. Tarjetas

- Se conservaron seis tarjetas, orden, estructura, proporciones y colores.
- Cada tarjeta recibió una clase semántica individual para futuros ajustes de encuadre.
- Los contenedores aceptan `img` o `picture` al 100 % de ancho y alto.
- Las imágenes usan `object-fit: cover`.
- `object-position` se controla mediante la variable `--media-position`, configurable por tarjeta.
- El valor provisional actual es `50% 50%`.

## 3. Footer móvil

- La marca ocupa todo el ancho de la grilla.
- Los grupos El Gran Poder y La Festividad permanecen en dos columnas.
- Información ocupa el ancho completo para evitar una columna vacía.
- Fuentes, créditos, licencias, enlaces institucionales y avisos de no publicación permanecen visibles.
- El margen vacío inferior medido es de 48 px, correspondiente al padding del componente.

## 4. Controles provisionales

- Los indicadores del hero tienen `aria-disabled="true"`.
- Ningún indicador conserva `aria-current` ni apariencia seleccionada.
- Los tres puntos se muestran atenuados y sin interacción.
- Los controles + y - del mapa ahora son botones `disabled` con etiquetas accesibles.
- El CTA del mapa continúa deshabilitado y rotulado como pendiente.

## 5. Validación

| Prueba | 1440 | 1024 | 390 |
|---|---|---|---|
| Overflow horizontal | No | No | No |
| Cruce adorno/título | No | No | No |
| Cruce adorno/lema | No | No | No |
| Cruce adorno/CTA | No | No | No |
| `object-fit` tarjetas | `cover` | `cover` | `cover` |
| Posición configurable | `50% 50%` | `50% 50%` | `50% 50%` |
| Indicadores activos | 0 | 0 | 0 |
| Botones de mapa deshabilitados | Sí | Sí | Sí |
| Objetivos interactivos menores de 44 px | 0 | 0 | 0 |
| Errores JavaScript | 0 | 0 | 0 |

Las combinaciones cromáticas utilizadas para texto se comprobaron con WCAG 2.x: todas alcanzan al menos nivel AA para texto normal. La relación mínima medida es 4.77:1 (carbón sobre turquesa).

## Capturas

- `../../GranPoderWeb-Archivo/output/screenshots/inicio-1440.png`
- `../../GranPoderWeb-Archivo/output/screenshots/inicio-1024.png`
- `../../GranPoderWeb-Archivo/output/screenshots/inicio-390.png`
