# Villa Carae · Casa Angelina / sitio completo

## Guion y decisiones

- **Referencia observada:** [Casa Angelina](https://www.casangelina.com/), Chromium, 21-12-2026. La apertura mostraba una narrativa visual por capas y letras, un recorrido editorial con secciones de estancia/experiencias y el acceso de reserva separado de la navegación. El ensayo local de EXN-253 documentó una portada a pantalla completa, contracción con scroll, una alternativa quieta y revelado tipográfico. El sitio retoma esos principios, con composición y texto propios.
- **Recorrido:** `index.html` (llegada al agua) → `concepto.html` (ensayo vertical de jardín y pausa) → `villa.html` (fachada, terraza/piscina, jardín, billar) → `habitaciones.html` (dos dormitorios y terrazas en paralelo) → `entorno.html` (costa citada en el briefing) → `experiencias.html` (momentos ligados a espacios documentados) → `contacto.html` (ubicación de zona y límites de información). El menú desplegable enlaza todas las páginas desde cada vista.
- **Tipo:** Cormorant Garamond + Manrope locales. Los archivos proceden de Google Fonts y llevan sus licencias SIL Open Font License 1.1 en `fonts/`. No se consulta una CDN en tiempo de ejecución.
- **Movimiento e interacción:** entrada de fotografía con escala, marco de portada que se contrae según scroll, capítulos que se revelan al entrar en viewport, menú de capítulos con telón y foco contenido, transición de navegación, habitaciones que expanden notas y galería modal con teclado, botones y gesto táctil. `prefers-reduced-motion` desactiva la escala/revelados/transiciones; el contenido permanece visible.
- **Imágenes:** exclusivamente JPEG existentes en `assets/`, servidos por rutas relativas. El inventario `docs/assets-inventory.md` no registra permisos de publicación. Estas fotos quedan en el prototipo local mientras el operador confirma titularidad y autorizaciones. No se usaron las fotos con personas ni la del aparcamiento con matrículas.
- **Información:** el brief cita costa de Cádiz, Atlanterra/Zahara, Bolonia, Tarifa, Conil y Barbate. No se asignan distancias ni tiempos. No se inventan nombres de habitaciones, servicios, precios, disponibilidad, dirección postal, correo, teléfono o envío de formularios. “Billar”, piscina, solárium, jardín y terrazas se nombran porque aparecen en el brief.

## Abrir y verificar

Abre `index.html` en un navegador moderno o sirve el repo desde su raíz con `python3 -m http.server 18912 --bind 127.0.0.1` y visita `http://127.0.0.1:18912/prototipos/completos/casa-angelina/`. Todas las rutas internas y los medios son relativos; no se necesita backend ni dependencias. El CLI de Playwright bloquea `file://`; la apertura directa de los siete HTML se comprobó con Chromium headless local y las capturas `*-file.png`. El servidor temporal de aceptación se inició desde este workspace en el puerto 18912 porque 8765 y 8766 ya estaban ocupados por servidores ajenos al sitio.

Las capturas de aceptación viven en `output/playwright/casa-angelina/` y no se publican como assets del sitio.
