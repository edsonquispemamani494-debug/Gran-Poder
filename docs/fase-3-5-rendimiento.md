# Rendimiento de las ocho vistas

Lighthouse 12.8.2 en Edge, emulación móvil, servidor de desarrollo en loopback. Las muestras corresponden al 25 de noviembre de 2026 y dependen de las condiciones de medición. Objetivos: rendimiento ≥90, LCP ≤2,50 s y CLS ≤0,10.

| Vista | Rendimiento | Accesibilidad automática | LCP | CLS | Transferencia |
|---|---:|---:|---:|---:|---:|
| Inicio, servidor con gzip | 89 | 100 | 3,68 s | 0,030 | 584 KB |
| Inicio, servidor anterior sin gzip | 86 | 100 | 3,83 s | 0,027 | 658 KB |
| Conoce el Gran Poder | 90 | 100 | 3,23 s | 0,003 | 502 KB |
| Danzas | 92 | 100 | 3,00 s | 0,019 | 1.054 KB |
| Fraternidades | 91 | 100 | 3,15 s | 0,007 | 690 KB |
| Vestimenta y Bordado | 89 | 100 | 3,45 s | 0,011 | 1.619 KB |
| Recorrido y Agenda | 83 | 100 | 4,35 s | 0,002 | 930 KB |
| Memoria | 95 | 100 | 2,56 s | 0,002 | 964 KB |
| Multimedia | 93 | 100 | 2,85 s | 0,003 | 1.433 KB |

Las siete vistas internas se midieron en el servidor anterior sin gzip. La [medición de Inicio con gzip](../../GranPoderWeb-Archivo/output/auditoria/fase-3-5/inicio-gzip.json), la [medición sin gzip](fase-3-5-lighthouse-inicio.json) y los [informes por vista](../../GranPoderWeb-Archivo/output/auditoria/fase-3-5/) conservan las muestras.

Cinco vistas obtuvieron 90 o más y las ocho cumplieron CLS. Ninguna alcanzó LCP ≤2,50 s en las corridas Lighthouse registradas. El mejor LCP de Inicio de esta fase fue 3,68 s frente a 3,00 s en la medición de Fase 3.4. La comparación entre fases no aísla las diferencias de red, fuentes o emulación.

Las dos familias se sirven en WOFF2 local con sus licencias. Los recursos ya comprimidos se sirven directamente. El servidor comprime HTML, CSS, JS, JSON y SVG cuando el cliente solicita gzip. La foto principal sigue en el HTML inicial con prioridad alta. Sus variantes móviles pasaron de 51 a 41 KB y de 140 a 120 KB, conservando originales y encuadre. La diferencia de transferencia entre las dos muestras finales de Inicio se midió con la misma selección de imágenes y fuentes.

La [prueba directa de Inicio](fase-3-5-inicio-verificacion.json) observó 80–336 ms con Edge en loopback y sin el perfil móvil de Lighthouse. Esta cifra comprueba la respuesta local y no equivale al objetivo de LCP móvil.

Pendientes para publicación: repetir las mediciones con el entorno de alojamiento autorizado, medir con red representativa y revisar el tamaño de archivos visibles en Recorrido y Vestimenta.
