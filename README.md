# Gran Poder Web

Base técnica del sitio de comunicación visual de la Festividad del Señor Jesús del Gran Poder.

Estado actual: **Fase 4.0 — entrega técnica y académica**. La publicación permanece bloqueada.

## Organización

- `css/` contiene estilos compartidos; `css/pages/` contiene estilos particulares de cada vista.
- `js/` contiene el punto de entrada y módulos compartidos; `js/pages/` contiene la lógica específica de cada vista.
- `assets/images/` conserva las imágenes agrupadas por tema; fuentes, iconos y librerías locales están en sus propias carpetas de `assets/`.
- `data/` conserva los datos JSON y `docs/` los informes y la documentación.
- `dist/` es el paquete estático de entrega. Las capturas finales están en `capturas-fase-4/`; las evidencias previas se conservan en la carpeta hermana `..\GranPoderWeb-Archivo\`.

## Vista previa de componentes

Desde la terminal integrada de Visual Studio Code:

```powershell
node dev/server.mjs
```

Después, abrir `http://localhost:4173/dev/components.html`.

También puede utilizarse la extensión Live Server sobre `dev/components.html`.

La vista previa es interna y no forma parte de la navegación pública.

## Página Inicio

Con el mismo servidor local, abrir `http://localhost:4173/`.

## Buscador global

El botón de búsqueda del header abre un diálogo accesible en las ocho vistas. El índice local se encuentra en `data/search-index.json`. Las transcripciones secundarias se identifican en los resultados.

## Recorrido y Agenda

Abrir `http://localhost:4173/pages/recorrido.html`. El mapa de 2026 muestra 19 puntos consultables y un trazado reconstruido sobre calles de OpenStreetMap. La leyenda distingue el tramo cotejado de las conexiones orientativas. La misma base local sirve al mapa de Inicio.

## Memoria

Abrir `http://localhost:4173/pages/memoria.html`. Incluye búsqueda, filtros documentales y visor fotográfico accesible.

## Multimedia

Abrir `http://localhost:4173/pages/multimedia.html`. Incluye reproductor oficial bajo demanda, galería audiovisual y visor fotográfico accesible.

## Evidencia de auditoría

La [entrega definitiva](docs/fase-4-0-entrega-definitiva.md) reúne capturas, resultados y pendientes. La [guía de entrega](docs/fase-4-0-guia-de-entrega.md) explica cómo ejecutar, actualizar y preparar la publicación. Para revisar el paquete estático ejecuta `node dev/server.mjs 4173 --dist` y abre `http://127.0.0.1:4173/`.

## Resoluciones de control

- Escritorio: 1920 y 1440 px.
- Tablet: 1024 y 768 px.
- Móvil: 390 y 360 px.

## Restricciones vigentes

- No publicar.
- No sustituir placeholders con material sin licencia.
- No completar datos culturales, históricos, agenda o recorrido sin fuentes verificadas.
- Los tokens marcados como provisionales deben contrastarse con Figma cuando esté disponible.
