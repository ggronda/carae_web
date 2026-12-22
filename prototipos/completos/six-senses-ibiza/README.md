# Villa Carae · recorrido de costa y habitaciones

## Guion y decisiones

La referencia oficial de Six Senses Ibiza devolvió HTTP 403 cuando se intentó abrir en Chromium durante el estudio de EXN-257 (21-12-2026). No se da por observada su interfaz real, menú, páginas, familia tipográfica ni efectos. El punto de partida verificable es el comentario de la diapositiva 9 recogido en EXN-257 y el comparador local: claridad para elegir, aire, fotografía descriptiva y dos estancias visibles juntas. El diagnóstico EXN-271 también registró el 403 y pidió mantener separada la investigación de la web terminada.

La propuesta de Carae traduce esas ideas a un recorrido propio, sin emular marca, textos ni diseño del hotel:

- **Inicio:** apertura de piscina y mar; el resto de capítulos aparece en escalas y ritmos distintos.
- **La casa:** fachada, idea de interior/exterior y una secuencia de escalera, jardín y agua.
- **Villa:** panorama de la casa; jardín, piscina/terraza y detalle interior. El billar se menciona como dato del briefing, sin inventar o simular una foto.
- **Habitaciones:** ambas opciones y sus terrazas están juntas en escritorio. Los nombres son títulos editoriales de este prototipo, no categorías comerciales. Cada imagen principal permite recorrer tres fotografías con controles y teclas Alt + flecha; el detalle se abre mediante un disclosure nativo.
- **Costa cercana:** paisaje de las fotos de Carae. Atlanterra y los nombres de lugares proceden del briefing; no se publican rutas o distancias no verificadas.
- **Días aquí:** piscina, jardín y posibles encuentros con lenguaje no transaccional; no se atribuyen servicios, formatos ni capacidad.
- **Contacto:** explica que faltan datos oficiales y evita inventar una dirección o simular reserva.

## Tipografía, movimiento y accesibilidad

El inventario no contiene fuentes web y `docs/brief-visual.md` mantiene la pareja tipográfica final pendiente. No se descargan fuentes remotas. Se declaran Cormorant Garamond e Inter como preferencias si existen en el sistema, con Georgia/Times y Arial/Helvetica como fallbacks locales. No se presenta la tipografía del referente como observada.

El menú se abre con una cortina y se cierra con Escape; el foco entra al primer enlace y vuelve al botón al cerrar. Las imágenes se revelan al entrar en viewport, la portada cambia unos píxeles de profundidad al hacer scroll en dispositivos con puntero fino, las páginas usan View Transitions cuando el navegador las ofrece y las galerías cambian recorte/imagen con controles accesibles. Todo el recorrido sigue disponible sin movimiento; `prefers-reduced-motion` quita las transiciones y la profundidad.

## Medios y derechos

Las fotografías referenciadas con `../../../assets/` son archivos locales del inventario de Carae. Sus autores, licencias y permisos de publicación no constan en el workspace. Su uso aquí es para revisión interna del prototipo y **no acredita autorización para distribuir o publicar**. La página de habitaciones reutiliza el baño de piedra disponible para dar contexto a las dos galerías; no afirma que la estancia mostrada sea un baño distinto. No se añadió material externo.

## Abrir y validar

- Entrada comprobada directamente en Chromium: abrir `index.html`. El sitio usa HTML estático, rutas relativas, CSS y JavaScript local; no necesita servidor.
- Para servir desde la raíz del repo: `python3 -m http.server 8765 --bind 127.0.0.1`, luego `http://127.0.0.1:8765/prototipos/completos/six-senses-ibiza/` (si el puerto está ocupado, usa `python3 -m http.server 0 --bind 127.0.0.1` y abre el puerto que imprime Python).
- Las siete rutas, imágenes, viewports, teclado, galería, disclosure y movimiento reducido se comprobaron en Chromium. Las capturas propias y la grabación interna están en `output/playwright/` del workspace.

## Evidencia de recorrido · 22 de diciembre de 2026

- Chromium real abrió las siete páginas desde `file:///…/prototipos/completos/six-senses-ibiza/`. Playwright CLI 0.1.27 bloquea `file://`, así que la interacción se recorrió en el servidor temporal iniciado en este workspace con `python3 -m http.server 0 --bind 127.0.0.1` (puerto asignado en esa sesión: 36773). El servidor no forma parte del sitio.
- Se recorrieron las siete rutas de menú en Chromium y se guardó una vista inicial a 1440 × 1000 y 390 × 844 para cada página en `output/playwright/`: `inicio`, `casa`, `villa`, `habitaciones`, `costa`, `dias` y `contacto`, con sufijos `-desktop.png` y `-mobile.png`. Las capturas son de viewport. Las imágenes diferidas se cargaron al recorrer el documento; una captura larga tomada sin desplazar no representa correctamente los revelados.
- Se comprobó carga de todas las imágenes locales (ancho natural mayor que cero tras activar carga de las imágenes diferidas), ausencia de desbordamiento horizontal en móvil (390 px), las siete rutas del menú, apertura/cierre con Escape y retorno de foco, galería por botón y teclado, disclosure de detalles, cambio de viewport y `prefers-reduced-motion`. La consola de Chromium registró 0 errores y 0 advertencias.
- El vídeo `output/playwright/recorrido-final.webm` muestra menú, entrada a las habitaciones, avance de galería, detalle desplegable y cambio a viewport móvil.
- Revisión independiente navegada, repetida contra el workspace confirmado: las siete páginas cargan; jerarquía editorial y ritmos propios se mantienen entre páginas y tamaños; no se encontraron defectos accionables. Se recomendó recorrer antes de capturar por la combinación de imágenes diferidas y revelados.

La referencia oficial siguió inaccesible por 403 en el estudio previo; por eso el trabajo se contrastó con EXN-257 y EXN-271, sin atribuir a Six Senses rasgos no observados. Las fotos del repo no tienen licencias o permisos de publicación documentados. Las capturas y el vídeo se conservan solo en este workspace para revisión interna y no se incluyen en la PR; el prototipo tampoco se despliega. Confirmar los derechos antes de distribuir medios o publicar el sitio.
