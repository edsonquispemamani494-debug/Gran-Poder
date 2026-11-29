# Fase 2.5.2 - Auditoría de contenidos y preparación visual

## Resultado general

La página conserva una estructura segura para prototipo, pero todavía no dispone de contenido documental publicable. Los textos actuales son títulos de navegación, avisos editoriales o descripciones explícitamente provisionales. No hay fechas, hitos, testimonios, información operativa de la iglesia ni fotografías autorizadas.

El bloqueo de publicación se mantiene mediante `noindex`, avisos visibles y el estado `publication.allowed: false` de `data/gran-poder.json`.

## Criterios de aceptación documental

Cada afirmación factual debe registrar una fuente identificable y la localización exacta de la evidencia. Los hechos históricos controvertidos o con cronologías divergentes requieren corroboración independiente. Cada testimonio necesita consentimiento, atribución aprobada y alcance de uso. Ninguna fotografía puede incorporarse sin autor, procedencia, licencia o permiso, texto alternativo y línea de crédito.

## Inventario por sección

### Elementos transversales y hero

| Elemento actual | Estado | Información faltante | Fuente requerida |
|---|---|---|---|
| “El Gran Poder” | Etiqueta de página | Confirmar denominación editorial final | Guía aprobada y revisión institucional |
| “Historia, fe y patrimonio de La Paz” | Bajada editorial provisional | Validar alcance y terminología | Revisión editorial e institucional |
| Resumen introductorio | Vacío; solo aviso de construcción | Síntesis documental de 40-70 palabras | Fuentes principales de Historia y Patrimonio |
| Imagen hero | Placeholder | Fotografía, contexto, autor, permiso, alt y crédito | Archivo o fotógrafo autorizado |

### Historia

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Origen y evolución | Periodización, antecedentes, actores, contexto y terminología | Documentos de archivo; inventarios culturales; investigación académica editada |
| Texto introductorio | 80-140 palabras de síntesis verificable | Dos o más fuentes cuando existan versiones distintas |
| Fotografía principal | Fecha aproximada, lugar, personas representadas y contexto | Archivo con referencia catalográfica o fotógrafo autorizado |
| Notas y referencias | Referencia por afirmación, páginas o folios | Registro bibliográfico o archivístico completo |

### Línea de tiempo

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Cuatro hitos | Fecha o rango, título, descripción y relevancia | Fuente primaria o institucional por cada hito |
| Orden cronológico | Criterio de selección y tratamiento de incertidumbres | Revisión de historiador/a o comité documental |
| Cuatro imágenes | Relación directa con cada acontecimiento | Archivo autorizado y metadatos de procedencia |
| Divergencias | Nota cuando las fuentes no coincidan | Al menos dos fuentes y explicación editorial |

No debe completarse una tarjeta solo para mantener cuatro hitos. Si la investigación valida menos o más elementos, deberá revisarse el número con aprobación visual posterior.

### Patrimonio cultural

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Alcance patrimonial | Denominación, alcance y objeto reconocido | Declaratorias, expedientes o inventarios oficiales |
| Contexto cultural | Explicación de su valor sin generalizaciones | Fuentes institucionales, académicas y revisión comunitaria |
| Terminología | Uso consistente de patrimonio material/inmaterial y nombres oficiales | Documentación oficial vigente |
| Fotografía principal | Manifestación representada, fecha, lugar y crédito | Fotógrafo o institución con licencia verificable |

### Fe y devoción

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Introducción | Contexto devocional y límites del enfoque | Fuente pastoral o institucional más investigación contextual |
| Tarjeta “Fe” | Descripción documentada y vocabulario validado | Fuentes académicas/institucionales y voces autorizadas |
| Tarjeta “Devoción” | Prácticas o expresiones concretas, sin generalizar | Investigación contextual y testimonios consentidos |
| Testimonios | Identidad o anonimato acordado, transcripción y consentimiento | Entrevista registrada y formulario de autorización |
| Dos fotografías | Contexto, sujetos, consentimiento y permisos | Fotógrafo autorizado; consentimiento si corresponde |

### Promesas y celebraciones

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Definición de promesa | Significado y uso del término en este contexto | Revisión comunitaria, fuentes pastorales o investigación documentada |
| Celebraciones | Descripción, relación y contexto; sin fechas no confirmadas | Fuentes oficiales y comunitarias verificables |
| Testimonio destacado | Texto aprobado, atribución y autorización | Consentimiento informado y aprobación de la cita final |
| Serie fotográfica | Secuencia, contexto, autoría y permisos | Reportaje autorizado con hoja de selección y licencias |

### Iglesia

| Elemento | Información faltante | Fuente verificable necesaria |
|---|---|---|
| Nombre oficial | Denominación institucional vigente | Parroquia, santuario, Arquidiócesis u organismo responsable |
| Historia | Fundación, transformaciones, relevancia y fechas | Archivo eclesiástico, municipal o investigación editada |
| Dirección y coordenadas | Datos exactos y vigentes | Fuente institucional oficial y verificación cartográfica |
| Horarios y contacto | Horarios, teléfono, canales oficiales y fecha de revisión | Canal oficial con control de vigencia |
| Accesibilidad | Accesos, barreras y servicios disponibles | Verificación oficial o visita documentada |
| Fotografía | Vista autorizada, fecha y crédito | Autor o institución con permiso de uso |

Los horarios y contactos deben incluir `lastOperationalCheck`; no deben conservarse como datos permanentes sin revisión.

## Fotografías requeridas

| ID de datos | Uso | Cantidad | Proporción recomendada | Mínimo recomendado |
|---|---|---:|---:|---:|
| `hero-main` | Hero principal con margen para recortes responsive | 1 | 3:2 | 1800 × 1200 px |
| `history-origin` | Historia / Origen y evolución | 1 | 4:3 | 1600 × 1200 px |
| `timeline-01` a `timeline-04` | Hitos históricos | 4 | 16:9 | 1200 × 675 px cada una |
| `cultural-heritage-main` | Patrimonio cultural | 1 | 4:3 | 1600 × 1200 px |
| `faith-main` | Tarjeta Fe | 1 | 4:3 | 1200 × 900 px |
| `devotion-main` | Tarjeta Devoción | 1 | 4:3 | 1200 × 900 px |
| `promises-main` | Serie panorámica | 1 | 20:7 | 2000 × 700 px |
| `church-main` | Iglesia | 1 | 1:1 | 1600 × 1600 px |

Total visual previsto: 11 fotografías. Una misma fotografía no debe duplicarse entre funciones documentales distintas salvo justificación editorial.

### Metadatos obligatorios por fotografía

- `assetPath` y variantes responsive.
- Autor o institución responsable.
- Fuente y URL o referencia de archivo.
- Licencia y enlace a sus términos, o referencia del permiso escrito.
- Texto alternativo contextual, no una repetición del pie.
- Pie de foto y línea de crédito.
- Fecha y ubicación cuando puedan verificarse.
- Estado de consentimiento cuando aparezcan personas identificables.
- Punto focal independiente para desktop, tablet y móvil.

Se recomienda generar derivados AVIF/WebP y un respaldo JPEG, con anchos aproximados de 480, 960, 1440 y 1920 px según el máster disponible. El archivo original autorizado debe preservarse fuera de la carpeta pública.

## Estructura de datos

`data/gran-poder.json` contiene:

- Estado editorial y bloqueo explícito de publicación.
- Política de verificación, permisos y testimonios.
- Plantilla completa de fuentes.
- Plantilla de testimonios con atribución, transcripción, consentimiento y usos aprobados.
- Campos de contenido por las seis áreas auditadas.
- Cuatro entradas vacías de línea de tiempo.
- Registros normalizados para 11 medios.
- Metadatos de autoría, fuente, licencia, permiso, alt, crédito, consentimiento y punto focal.
- Requisitos mínimos de evidencia por sección.

Los atributos `data-content-section`, `data-entry-id` y `data-media-id` de la página corresponden directamente con sus identificadores JSON. Esto permite incorporar contenido real posteriormente sin cambiar la composición.

## Ajustes técnicos realizados

1. Se añadieron identificadores documentales a secciones, hitos y espacios fotográficos; no producen cambios visuales.
2. La navegación temática ahora usa un solo cálculo de sección activa basado en la línea de lectura.
3. La pestaña activa se centra únicamente dentro del scroller horizontal móvil; ya no se utiliza `scrollIntoView`, evitando movimientos verticales imprevistos.
4. `aria-current="location"` sigue actualizándose para tecnologías de asistencia.
5. Colores, composición, medidas y animaciones permanecen sin cambios.

## Estado de publicación

La página no está lista para publicación. La estructura puede recibir contenido, pero todos los bloques documentales principales continúan pendientes de investigación, validación editorial y autorización visual.
