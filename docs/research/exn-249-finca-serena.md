# EXN-249 · Villa Carae: decisiones y recorrido

Fecha de observación: 21-12-2026. Workspace local del issue; prototipo no publicado.

## Referencia observada

- URL pública: https://www.unicohotels.com/es/finca-serena-mallorca/ (consultada con Playwright CLI + Chromium el 21-12-2026).
- La página organiza el relato con una navegación compacta y capítulos reconocibles: habitaciones, experiencias, restaurante, ubicación y eventos. Alterna bloques fotográficos y texto breve, usa imágenes a gran escala y termina con un pie de ubicación/contacto. El acceso a reserva está separado como acción propia.
- La captura estructural mostró cabecera de navegación persistente, portada visual, presentación breve, varios capítulos, reseñas y pie con ubicación. La referencia llegó a Chromium con 0 errores y 1 aviso de consola; esa observación corresponde a la página pública, no a esta implementación.
- Se adopta el ritmo de paisaje, pausa y capítulos enlazados, con composiciones y texto nuevos de Carae. No se reutiliza el HTML, la identidad visual, la redacción ni los medios de la referencia.

## Dirección y contenido

- Siete páginas HTML independientes: inicio, concepto, villa, habitaciones, entorno, experiencias y ubicación/contacto. Cada vista lleva número de capítulo, menú global, atajo de contenido, enlace siguiente y retorno a inicio.
- El diseño usa una apertura de altura parcial, fotografías del inventario local, asimetrías y silencios tipográficos. El billar está especificado en el briefing; el sitio no inventa dirección, correo, tarifas, disponibilidad, otros servicios ni canales de reserva. La vista final explica con claridad qué no tramita este prototipo.
- Las habitaciones se presentan juntas en una sola página, con las terrazas y detalles fotográficos disponibles en el inventario.
- El capítulo de villa incluye jardines, terraza/piscina/solárium, zonas comunes y billar; el entorno nombra jardín, costa y playa sin asignar distancias o itinerarios no documentados.
- Tipografía: Source Serif 4 + Manrope figura como pareja prevista en el addendum. No hay ficheros de esas familias en este checkout. Se usa una pila local con Georgia/Times para el contraste editorial y Avenir/Arial como sans; no hay dependencia de red ni descarga.
- Las fotos existentes no tienen titularidad, licencia o autorización de publicación documentadas (`docs/assets-inventory.md`). Se usan en el prototipo; las capturas y el vídeo de revisión interna quedan en `output/playwright/`, sin adjuntarse a la PR. El operador debe confirmar derechos antes de una publicación externa.
- El addendum remite a `docs/auditoria-visual-fase2.md`, pero el archivo no existe en este checkout. Se contrastó la referencia pública y el inventario actual sin modificar esos documentos generales.

## Movimiento e interacción

- Menú de pantalla completa con apertura recortada, cierre con Escape, retorno de foco e inert para mantener el foco dentro de navegación disponible.
- Progreso vertical y escenas que se revelan al entrar en viewport; movimiento pausado de fotografía al avanzar el scroll.
- Selector de dos paisajes en portada con estado `aria-pressed` y texto alternativo actualizado.
- Galería de habitaciones con modal nativo, foco, flechas de teclado, anterior/siguiente y gesto horizontal táctil. `prefers-reduced-motion` quita desplazamientos y revelados.

## Abrir y evidencia

- Abrir `prototipos/completos/finca-serena/index.html` directamente en Chromium; las páginas, CSS, JS y medios usan rutas relativas locales.
- Capturas de validación propias: `output/playwright/`. No es necesario ejecutar servidor.
- La verificación final debe recorrer menú, enlaces, selector de portada, galería, teclado, viewport móvil/desktop, estado de movimiento reducido y consola.

## Validación de apertura y estado final

- Playwright CLI bloquea la navegación `file:` aunque Chromium está disponible. Se usó como alternativa de comprobación un servidor temporal desde la raíz del checkout: `python3 -m http.server 8765 --bind 127.0.0.1`, y se abrió `http://127.0.0.1:8765/prototipos/completos/finca-serena/index.html`. El HTML y sus dependencias locales también pueden abrirse directamente desde disco; no se requiere servidor en uso normal.
- Evidencia propia escritorio (1440×1000) y móvil (390×844) para cada uno de los siete HTML en `output/playwright/`. Recorrido de vídeo: `output/playwright/recorrido-carae.webm`.
- La revisión de segundo agente probó las siete rutas a 390 px (sin overflow), imágenes, galería y movimiento reducido. Encontró dos detalles (leyenda A/B y foco del menú); ambos se corrigieron. En la repetición local, el menú modal mantiene y envuelve el foco con Tab/Shift+Tab, Escape lo cierra y devuelve foco; el marcador secundario acompaña el cambio a Horizonte. Comprobación final independiente pendiente.
