# Matriz de integración — Fase 3.1

Fecha de validación: 23 de noviembre de 2026.

| Vista | Ruta | Funcionalidades revisadas | Datos / medios | Resultado |
|---|---|---|---|---|
| Inicio | `/index.html` | Header, menú móvil, seis accesos, módulos plegables, CTA, buscador global y footer | Fotografías verificadas y estados documentales provisionales | Conforme |
| Conoce el Gran Poder | `/pages/gran-poder.html` | Navegación temática, cinco secciones documentales, animaciones discretas, buscador y footer | Contenido pendiente claramente separado; medios con créditos | Conforme |
| Danzas | `/pages/danzas.html` | Búsqueda, filtro respaldado por datos, seis tarjetas, ficha modal, Escape y retorno del foco | `data/danzas.json`; imágenes acreditadas | Conforme |
| Fraternidades | `/pages/fraternidades.html` | Búsqueda, filtro, tres registros visibles, ficha modal, Escape y retorno del foco | `data/fraternidades.json`; selección no presentada como lista oficial completa | Conforme |
| Vestimenta y Bordado | `/pages/vestimenta.html` | Galería de siete registros, visor, flechas, Escape y retorno del foco | `data/vestimenta.json`; créditos y licencias visibles | Conforme |
| Recorrido y Agenda | `/pages/recorrido.html` | Leaflet, zoom, desplazamiento, estado sin conexión, alternativa textual y agenda vacía documental | `data/recorrido-agenda.json`; cero rutas o marcadores ficticios | Conforme |
| Memoria | `/pages/memoria.html` | Búsqueda, filtro documental, trece tarjetas, visor, Escape y retorno del foco | `data/memoria.json`; testimonios no inventados | Conforme |
| Multimedia | `/pages/multimedia.html` | Galería de ocho fotos, visor accesible y reproductor oficial bajo demanda | `data/multimedia.json`; un video oficial mediante YouTube sin descarga local | Conforme |

## Navegación compartida

Las ocho vistas presentan el mismo orden en desktop y móvil: Inicio, El Gran Poder, Danzas, Fraternidades, Vestimenta, Recorrido, Memoria y Multimedia. Cada vista tiene exactamente un enlace con `aria-current="page"` en ambas navegaciones.

## Buscador global

- Índice: 27 destinos en `data/search-index.json`.
- Incluye páginas y registros documentales verificados.
- Excluye narrativas, fechas, rutas, actividades y testimonios pendientes.
- Expone título, sección, tipo, resumen y enlace.
- Admite escritura instantánea, recorrido con flechas, Escape, estado sin resultados y restauración del foco.
- `publicationAllowed` permanece en `false`.

## Matriz de resoluciones

Las ocho vistas se comprobaron en 1440 × 900, 1024 × 900 y 390 × 844 px. En las 24 combinaciones se obtuvo:

- desbordamiento horizontal: 0;
- imágenes locales rotas: 0;
- imágenes sin atributo `alt`: 0;
- controles visibles menores de 44 px: 0;
- texto visible menor de 11 px: 0;
- errores JavaScript no atribuibles a red externa: 0.
