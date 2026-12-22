# Villa Carae — interpretación editorial de The Madrid EDITION

## Dirección y límites de referencia

- Referencia solicitada: <https://www.editionhotels.com/madrid/>. Consultada el 21 de diciembre de 2026; redirige y Chromium devuelve HTTP 403. No se pudo observar la experiencia real ni confirmar tipografía, páginas o estados del menú. El ensayo local `prototipos/referencias/madrid-edition/NOTAS.md` conserva la comprobación y el contraste de composición ya realizado; no se atribuyen al sitio real observaciones que no se pudieron hacer.
- Lectura del ensayo local: encuadre amplio de fachada, serif de gran escala, navegación escueta y alternancia de arquitectura e interior con paisaje. Se reconstruyó como una lectura de casa atlántica: el índice funciona como partitura de capítulos y cada página cambia de escala y composición.
- Tipografía: Libre Caslon Text + Inter aparecen en el plan de auditoría con licencia SIL OFL 1.1, pero no hay archivos de fuente licenciados en este checkout. La web no carga fuentes externas ni las incluye; declara esas familias como preferidas y usa Baskerville/Georgia y Helvetica/Arial del sistema como fallback local. No se afirma que la tipografía del referente esté identificada.

## Recorrido y movimiento

- `index.html` abre la portada y el índice tipográfico. Las rutas relativas conducen a `concepto.html`, `villa.html`, `habitaciones.html`, `entorno.html`, `experiencias.html` y `contacto.html`. Cabecera y pie permiten volver al índice y avanzar/retroceder.
- El menú a pantalla completa se abre desde “Índice”; al terminar su entrada, el foco pasa al primer enlace. Tab queda dentro del menú, Escape lo cierra y el foco vuelve al botón. Los enlaces siguen siendo enlaces nativos.
- Las escenas tienen máscara/escala de entrada y un desplazamiento de profundidad de hasta 13 px al recorrer la página. Las fotografías editoriales entran al campo de lectura. En `habitaciones.html`, cada estancia expande un detalle con control y estado accesible.
- `prefers-reduced-motion` omite el parallax y hace visibles los detalles sin revelado animado.

## Medios y derechos

Las fotografías referenciadas son archivos del propio repositorio bajo `assets/`: fachada, escalera, piscina/terraza, dormitorios, ducha, jardín y vistas. El inventario `docs/assets-inventory.md` advierte que no constan titularidad ni autorización de publicación. Esta implementación las reutiliza en el prototipo interno sin declarar derechos resueltos; confirmar permisos antes de distribuir o publicar el sitio.

## Cómo abrir

Abrir `index.html` desde esta carpeta en un navegador moderno. HTML, CSS, JS y fotos usan rutas locales. También se puede servir desde la raíz con `python3 -m http.server 8765 --bind 127.0.0.1` y visitar `http://127.0.0.1:8765/prototipos/completos/madrid-edition/`. No necesita backend, instalación ni red. Las capturas propias y el vídeo de recorrido se guardarán en `output/playwright/` una vez comprobados.

## Comprobación del prototipo · 22 diciembre 2026

- Chromium mediante Playwright CLI: la apertura `file://` se rechazó explícitamente por la CLI (“Access to file protocol is blocked”). Para recorrer rutas relativas y assets se usó el servidor temporal documentado arriba; no se añadió configuración al proyecto. La apertura directa en un navegador que permita `file://` queda pendiente por la limitación de la CLI.
- Se recorrieron inicio, concepto, villa, habitaciones, entorno, experiencias y contacto a 1440 × 900 y 390 × 844. Todas las fotografías cargaron (naturalWidth mayor que cero) y el ancho del documento coincidió con el viewport en las siete vistas móviles y de escritorio. Los enlaces HTML internos respondieron 200; la consola Chromium no mostró errores ni avisos.
- Se comprobó el menú con teclado: Enter lo abre, al concluir la entrada el foco llega al primer enlace, Tab recorre los enlaces, Escape lo cierra y devuelve el foco al botón. Se comprobaron los detalles expandibles con `aria-expanded`; con `prefers-reduced-motion: reduce` los revelados quedan visibles sin espera y se omite el parallax.
- Capturas propias: `output/playwright/madrid-edition-index-desktop.png` y `madrid-edition-{concepto,villa,habitaciones,entorno,experiencias,contacto}-desktop.png`; y `madrid-edition-{index,concepto,villa,habitaciones,entorno,experiencias,contacto}-mobile-390x844.png`. Vídeo corto del menú y detalle: `output/playwright/madrid-edition-recorrido.webm`.
- Limitación: las capturas verifican el prototipo interno y sus recursos locales, no los permisos de publicación de las fotos. Antes de distribuir o publicar hay que confirmar los derechos indicados como pendientes en `docs/assets-inventory.md`.

## Revisión visual independiente · 22 diciembre 2026

- Una segunda sesión de Chromium recorrió las siete páginas a 1440 × 900 y 390 × 844. Las imágenes cargaron, `scrollWidth` coincidió con el viewport móvil y no aparecieron errores ni avisos de consola.
- Se comprobaron menú y Escape con retorno de foco, y `prefers-reduced-motion`: las escenas permanecen visibles sin depender de la animación.
- La revisión observó que el botón expandido de habitación cambiaba su etiqueta, pero conservaba el signo `＋`. Se corrigió para mostrar `−` al abrir y `＋` al cerrar; queda revalidado en la interacción.
- Capturas completas revalidadas: `output/playwright/madrid-edition-validated-{home,concepto,villa,habitaciones,entorno,experiencias,contacto}-{desktop,mobile-390x844}.png`. El vídeo de recorrido anterior se conserva en `output/playwright/madrid-edition-recorrido.webm`.
- La apertura directa `file://` sigue sin poder comprobarse con Playwright CLI, que bloquea ese protocolo. La revalidación final se hizo con `python3 -m http.server 18777 --bind 127.0.0.1` desde la raíz del workspace; un servidor anterior en `8765` pertenecía a otro directorio y devolvía 404. La referencia redirige a Marriott y acaba en HTTP 403 (22/12/2026).
- Capturas finales refrescadas de las siete páginas a 1440 × 900 y 390 × 844: `output/playwright/madrid-edition-final-{index,concepto,villa,habitaciones,entorno,experiencias,contacto}-{desktop,mobile}.png`. La captura `madrid-edition-final-index-revealed-desktop.png` se tomó después de desplazar hasta el bloque con revelado para documentar su estado visible. Se conservan las capturas anteriores y el vídeo `madrid-edition-recorrido.webm`.
- Revisión independiente navegada con una segunda sesión de Chromium: siete páginas, continuidad de navegación, habitaciones y detalle, menú/Escape y lectura móvil; sin errores de consola ni hallazgos bloqueantes. La revisión pidió que la captura de página completa mostrara el bloque de revelado ya activado; se añadió la captura indicada arriba.
- Se conserva la limitación de la referencia real (403) y la pendiente de derechos de las fotografías. Esta revisión no cambia el estado de licencias.
