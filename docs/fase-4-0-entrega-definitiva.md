# Gran Poder Web · Entrega definitiva

**29 de noviembre de 2026.** Entrega técnica y académica del sitio documental de la Festividad del Señor Jesús del Gran Poder. El código fuente, la distribución estática, la copia de seguridad y las evidencias se entregan para revisión. La autorización de publicación y los pendientes documentales indicados abajo siguen abiertos.

## Entregables

- [Proyecto fuente](../README.md), [distribución estática](../dist/index.html) y [copia integral ZIP](../gran-poder-web-fase-4-0-respaldo.zip).
- [Guía técnica, arquitectura, inventario de funciones y manual de usuario](fase-4-0-guia-de-entrega.md).
- [Manual de actualización por JSON](fase-3-6-manual-contenidos.md). Las instrucciones para publicar después de la autorización están en la guía de entrega.
- [Inventario de fuentes](../data/sources.json), [registro de créditos y licencias fotográficas](../data/photo-credits.json), [derechos audiovisuales](../data/multimedia.json) y [fuentes de ruta y agenda](../data/recorrido-agenda.json).
- [Resultados de accesibilidad y compatibilidad](fase-4-0-validacion.json), [resumen Lighthouse](fase-4-0-rendimiento.json) e [informes originales](fase-4-0-lighthouse/).

## Cierre de contenidos y pruebas

| Vista | Verificado en la entrega | Estado documental | Capturas finales |
| --- | --- | --- | --- |
| Inicio | Accesos, menú móvil y foco tras Escape, búsqueda global por teclado, carrusel, patrimonio, footer y referencia a video institucional. Cuenta de días de calendario con cambio de fecha a medianoche de La Paz. | La cobertura del lanzamiento reporta el 22 de mayo de 2027. Falta la hora oficial para el contador de horas, minutos y segundos. | [1440](../capturas-fase-4/inicio-1440.png) · [390](../capturas-fase-4/inicio-390.png) |
| Conoce el Gran Poder | Historia, cronología, patrimonio, fe y devoción, promesas y santuario. Se conservan anclas y fuentes. | Selección documentada. | [1440](../capturas-fase-4/gran-poder-1440.png) · [390](../capturas-fase-4/gran-poder-390.png) |
| Danzas | Inventario con 19 registros, fichas ilustradas disponibles, visor y búsqueda por alias. Vestimenta y características cuando las respalda cada ficha. | Descripciones e imágenes pendientes para registros sin documentación suficiente. | [1440](../capturas-fase-4/danzas-1440.png) · [390](../capturas-fase-4/danzas-390.png) |
| Fraternidades | Fichas de la selección disponible, avisos de alcance, filtro por danza, paginación, archivo de 2017 y rol de la Promesa de 2026. | La Entrada de 2026 conserva únicamente los dos extremos corroborados del rol. El orden completo necesita el programa original de la Asociación. | [1440](../capturas-fase-4/fraternidades-1440.png) · [390](../capturas-fase-4/fraternidades-390.png) |
| Vestimenta y Bordado | Técnicas, materiales, máscaras, ornamentos, galería y visor. | Conserva las fichas y las atribuciones de las fotografías. | [1440](../capturas-fase-4/vestimenta-1440.png) · [390](../capturas-fase-4/vestimenta-390.png) |
| Recorrido y Agenda | Marcadores verificados, partida y final referenciados, selector histórico, agenda filtrable, vínculos a roles y carga de teselas OSM. | El trazado histórico íntegro se ofrece en texto según las fuentes disponibles. El mapa dibuja un tramo orientativo. El resto del trazado de 2026 y el programa y recorrido detallados de 2027 siguen pendientes. | [1440](../capturas-fase-4/recorrido-1440.png) · [390](../capturas-fase-4/recorrido-390.png) |
| Memoria | Filtro por año, archivo fotográfico progresivo y visor. | Se mantiene el enlace a la Colección Stege. Los testimonios sin permiso de difusión quedan pendientes. | [1440](../capturas-fase-4/memoria-1440.png) · [390](../capturas-fase-4/memoria-390.png) |
| Multimedia | Selección de tres videos, carga bajo demanda, galería, visor y créditos. | Se verificó avance de reproducción en Edge. Las entrevistas mantienen sus requisitos de autorización. | [1440](../capturas-fase-4/multimedia-1440.png) · [390](../capturas-fase-4/multimedia-390.png) |

La fecha de 2027 se registra como día anunciado, atribuido a la [cobertura del lanzamiento del 25 de noviembre](https://radiosplendid.bo/gran-poder-2027-se-realizara-el-22-de-mayo-y-estrenara-palco-principal/). La [cobertura de ABI reproducida en El Potosí](https://elpotosi.net/cultura/20261126_gran-poder-2027-sera-en-mayo-y-estrenara-un-palco-principal.html) corrobora el acto y el mes. Para el rol de la Entrada de 2026, la [cobertura que enlaza el programa](https://www.bolivia.com/turismo/noticias/revisa-el-rol-de-ingreso-de-las-fraternidades-para-el-gran-poder-594337) remite a una publicación que no pudo consultarse durante el cierre. La foto de portada de la noticia no contiene el rol. Se mantienen las reservas documentales de [Fase 3.6](fase-3-6-cierre-integral.md).

## Matriz técnica

| Requisito | Evidencia y resultado |
| --- | --- |
| Ocho vistas y seis resoluciones | Edge 157 en 1920, 1440, 1024, 768, 390 y 360 px. Las 48 combinaciones devolvieron HTTP 200, sin imágenes locales rotas, desbordamientos ni excepciones JavaScript registradas. Capturas completas a 1440 y 390 px. |
| Interacción y teclado | Flujos representativos en la distribución servida desde un subdirectorio. Menú, búsqueda, carrusel de Inicio, filtros, fichas, visores, marcador y reproducción externa. La navegación por teclado se probó en los flujos registrados. |
| Enlaces internos | 178 destinos únicos comprobados, incluidos los resultados de búsqueda y anclas dinámicas. Cero fallos. |
| Servicios externos | OpenStreetMap cargó seis teselas en la prueba móvil de Recorrido. Los tres videos institucionales avanzaron en YouTube después de activar cada reproductor. |
| Accesibilidad | Cero infracciones detectadas por axe-core 4.10.3 en las 48 combinaciones de vista inicial, con movimiento reducido. Se ajustó el contraste de texto y botones mediante tonos ya utilizados y la semántica de dos regiones. Se comprobó el retorno de foco al cerrar el menú. La prueba automática no certifica conformidad completa. |
| Compatibilidad | Edge fue el navegador disponible. Chrome, Firefox, Safari y WebKit no se encontraron instalados. Pruebas en dispositivos físicos y con lectores de pantalla pendientes. |
| SEO | Título, descripción, Open Graph, favicon y datos estructurados de cada una de las ocho vistas distribuidas. Página de error y robots de prueba. El sitemap de ocho entradas, las canónicas y la 404 con prefijo se comprobaron en una copia aislada con dominio de prueba. La distribución entregada espera el dominio definitivo. |
| Hosting | Paquete estático con rutas relativas, WebP, fuentes, JavaScript y datos locales. Los recursos externos usan HTTPS. La 404 de `dist/` devolvió estado HTTP 404 con su CSS y directiva de no indexación. El entorno público real y su HTTPS quedan por comprobar después de la autorización. |
| Derechos y publicación | Inventarios y fuentes preservados. Revisar el alcance de las licencias y consentimientos antes del despliegue. Todos los registros que tienen el campo de publicación lo conservan deshabilitado. |

## Rendimiento de la distribución

Lighthouse 12.8.2 se ejecutó en Edge con perfil móvil simulado contra el servidor local con gzip. La compilación agrupa las hojas propias en una solicitud por vista y los héroes móviles de Inicio y Recorrido usan variantes WebP de 768 px. Se conservan los encuadres, las fotos originales y sus atribuciones. Las variantes móviles comparadas bajaron de 120.496 a 77.562 bytes en Inicio y de 233.654 a 124.394 bytes en Recorrido.

| Vista | Performance | Accesibilidad Lighthouse | LCP, segundos | CLS |
| --- | ---: | ---: | ---: | ---: |
| Inicio | 94 | 100 | 2,944 | 0,0014 |
| Conoce el Gran Poder | 94 | 100 | 2,785 | 0,0028 |
| Danzas | 96 | 100 | 2,559 | 0,0101 |
| Fraternidades | 92 | 100 | 3,157 | 0,0072 |
| Vestimenta y Bordado | 93 | 100 | 3,082 | 0,0016 |
| Recorrido y Agenda | 92 | 100 | 3,008 | 0,0334 |
| Memoria | 97 | 100 | 2,317 | 0,0022 |
| Multimedia | 98 | 100 | 2,256 | 0,0028 |

Las ocho vistas alcanzaron Performance ≥ 90 y CLS ≤ 0,1. Memoria y Multimedia alcanzaron LCP ≤ 2,5 s. En las otras seis, la fotografía de cabecera sigue siendo el elemento LCP bajo limitación simulada de red y CPU. La primera medición de Inicio y Recorrido dio 3,994 y 3,692 s, respectivamente. Los valores finales bajaron a 2,944 y 3,008 s. Son mediciones de laboratorio. El rendimiento de campo dependerá de alojamiento, caché, conexión y dispositivo. [Comparación anterior](fase-4-0-rendimiento-antes.json) · [Resultados finales](fase-4-0-rendimiento.json).

## Decisión de publicación

Desde el entorno de revisión no se publicó el proyecto. Se mantienen `publication.allowed: false`, `noindex, nofollow` y `Disallow: /`. Para abrir el sitio se requiere decisión expresa sobre dominio, acceso público, indexación, licencias y contenidos pendientes. Las pruebas automáticas no sustituyen una revisión con personas usuarias. No se realizaron encuestas ni pruebas con participantes para esta entrega.
