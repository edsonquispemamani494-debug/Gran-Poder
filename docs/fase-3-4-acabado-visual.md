# Fase 3.4 · Acabado visual y experiencia de usuario

Prototipo local para revisión. La publicación sigue bloqueada y las ocho vistas conservan `noindex, nofollow`. Se mantuvieron los tokens cromáticos, las familias Playfair Display y Montserrat, la marca GP provisional y los contenidos documentales.

## Comparación visual

| Vista | Antes | Después |
|---|---|---|
| Inicio | Hero dividido con puntos inactivos, una sola llamada a la acción en móvil y el mismo recorte en dos accesos | Mural fotográfico inmersivo, título de mayor escala, «Descubrir» con ancla, dos acciones táctiles, crédito oscuro legible y foto de archivo distinta en Memoria. Bloque de próxima edición antes del footer. |
| Conoce el Gran Poder | Titular editorial con interlínea más cerrada | Interlínea equilibrada y fotografía existente enmarcada en la composición granate. Se mantienen las anclas, la cronología y sus fuentes. |
| Danzas | Hero asimétrico y mosaico de fichas | Jerarquía de título afinada, recorte móvil más compacto y transición corta al abrir fichas. |
| Fraternidades | Hero dividido y 69 filas extendidas en la página | Foto más compacta en móvil e inventario desplazable con foco de teclado y búsqueda existente. |
| Vestimenta | Hero con detalle de trajes y tarjetas artesanales de altura mínima | Hero móvil más compacto y tarjetas ajustadas a su contenido. Se conservan galería y visor. |
| Recorrido y Agenda | Foto y crédito directamente sobre el recorte | Recorte móvil ajustado y crédito sobre base carbón. Se conservan el mapa y los antecedentes textuales. |
| Memoria | Hero fotográfico y archivo por tandas | El hero se separa del archivo con un remate dorado. Se conservan el filtro por año y las tandas de seis. |
| Multimedia | Hero fotográfico y galería horizontal | El hero termina con remate magenta y la entrada al visor usa una transición corta. El reproductor sigue bajo demanda. |

## Movimiento y fecha oficial

| Interacción | Implementación |
|---|---|
| Entrada editorial | Desplazamiento de 0,45 rem durante 360 ms al entrar en pantalla y 440 ms en textos secundarios del hero. El título y la fotografía principal pueden pintarse de inmediato. |
| Visores, fichas y buscador | Aparición del diálogo en 180 ms. Se conserva el cierre con Escape y el retorno de foco. |
| Indicador de desplazamiento | Flecha con desplazamiento de 0,2 rem durante 160 ms al apuntar o enfocar. |
| Galerías, menú y filtros | Se conservan los controles, estados y transiciones existentes. Los resultados nuevos pueden usar la entrada editorial y siguen visibles durante la carga. |
| Movimiento reducido y fallos de JavaScript | Las entradas nuevas se activan con `prefers-reduced-motion: no-preference`. Los textos estáticos y las fotografías no dependen de una clase de aparición para ser visibles. Los controles que consultan JSON todavía precisan JavaScript. |

Inicio muestra «Próxima edición · Fecha por confirmar». Para activar las cuatro unidades, una revisión editorial debe registrar una fecha y hora con zona explícita, un estado confirmado y el identificador de una fuente oficial en `data/recorrido-agenda.json`. Las cifras se actualizan sin anuncios por segundo para lectores de pantalla. La hora se muestra en Bolivia. El hero utiliza la fotografía de Morenada licenciada en vez del reproductor documental.

## Capturas

| Vista | Fase 3.4 (px) | Fase 3.3 (antes) |
|---|---|---|
| Inicio | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-inicio-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-inicio-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-inicio-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-inicio-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-inicio-390.png) |
| Conoce el Gran Poder | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-gran-poder-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-gran-poder-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-gran-poder-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-gran-poder-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-gran-poder-390.png) |
| Danzas | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-danzas-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-danzas-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-danzas-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-danzas-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-danzas-390.png) |
| Fraternidades | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-fraternidades-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-fraternidades-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-fraternidades-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-fraternidades-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-fraternidades-390.png) |
| Vestimenta | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-vestimenta-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-vestimenta-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-vestimenta-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-vestimenta-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-vestimenta-390.png) |
| Recorrido y Agenda | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-recorrido-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-recorrido-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-recorrido-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-recorrido-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-recorrido-390.png) |
| Memoria | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-memoria-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-memoria-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-memoria-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-memoria-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-memoria-390.png) |
| Multimedia | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-multimedia-1440.png) · [1024](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-multimedia-1024.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-4-multimedia-390.png) | [1440](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-multimedia-1440.png) · [390](../../GranPoderWeb-Archivo/output/screenshots/fase-3-3-multimedia-390.png) |

## Verificación

[Resultados de las ocho vistas](fase-3-4-validacion.json) · [Pruebas específicas de Inicio y contador](fase-3-4-inicio-verificacion.json).

La validación en Chromium cubrió 24 escenarios en 1440, 1024 y 390 px: cero desbordamientos, imágenes locales rotas, errores JavaScript detectados o infracciones automáticas de axe. Se verificaron apertura y cierre del menú con Escape y retorno del foco en las ocho vistas, búsqueda global, filtro y ficha de Danzas, filtro de Fraternidades, carga adicional en Memoria, visores y zoom del mapa. El componente de fecha se probó con un dato simulado aislado del repositorio.

El entorno mostró el aviso de desconexión de OpenStreetMap. Se comprobó el montaje del reproductor oficial bajo demanda y queda pendiente validar la reproducción externa. La evaluación automática se complementó con inspección visual de Inicio y no equivale a una prueba con lector de pantalla.

## Rendimiento de Inicio

Inicio conserva WebP, reserva dimensiones en las imágenes, da prioridad al hero y difiere las fotografías secundarias. El hero usa candidatos de 480 y 960 px en móvil y hasta 1920 px en pantallas grandes. La separación entre el render de la fotografía y la animación permite mostrarla en cuanto está lista.

| Medición Lighthouse móvil | Fase 3.2 | Fase 3.4 |
|---|---:|---:|
| Rendimiento | 79 | 94 |
| Accesibilidad | 100 | 100 |
| LCP | 3,68 s | 3,00 s |
| CLS | 0 | 0,026 |
| Transferencia | 461 KB | 623 KB |

[Informe Lighthouse de Inicio](fase-3-4-lighthouse-inicio.json). El LCP de laboratorio bajó unos 0,68 s y la transferencia subió en esa corrida. Las cifras son muestras de laboratorio. En la sesión Chromium con red restringida, la carga observada del hero tardó alrededor de 9 s. Sigue pendiente probar fuentes externas bajo condiciones de red representativas.

## Archivos y pendientes

- Interfaz: `index.html`, las siete páginas de `pages/`, `css/finish.css` y `css/home.css`.
- Interacción: `js/main.js`, `js/motion.js` y `js/next-edition.js`.
- Datos: `data/recorrido-agenda.json` y `data/photo-credits.json`.
- Entrega: este informe, resultados JSON de la Fase 3.4, README y 24 capturas.
- Pendientes: fecha y geometría oficiales, dependencias externas de mapa y vídeo, prueba con lector de pantalla y activos e identidad definitivos.
