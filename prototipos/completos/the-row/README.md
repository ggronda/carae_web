# Villa Carae — capítulos editoriales

## Dirección de arte y fuentes

La referencia pública [The Row](https://www.therow.com/) se observó en Chromium el 22/12/2026, a 1280 × 720. La portada cargó en español: navegación agrupada en cabecera, una imagen de colección que domina el primer pliegue, mucho espacio libre, tipografía de escala contenida en navegación y pie y texto escaso. Se observó el sitio real, incluidos el menú desplegable y el panel de privacidad; sus productos, textos, marca e imágenes no se reutilizan.

La auditoría de Fase 2 ya recogida en Linear EXN-271 describe también el contraste de escala entre imagen y controles, la navegación editorial, y una apertura que parecía vacía en su sesión. En Carae, esos principios se traducen con fotografías locales reales y composición propia: imagen de agua en portada; titulares en serif con cortes desplazados; etiquetas sans espaciadas; papel mineral, tinta oscura y verde de jardín. Los capítulos cambian de composición: portada en cruce de planos; concepto en retrato vertical; villa en secuencia de fachada, piscina, jardín e interior; habitaciones en díptico con terrazas juntas; entorno en recorrido descendente; tiempo en una línea de momentos; contacto en composición informativa estática.

Se eligieron Cormorant Garamond para titulares y Work Sans para navegación y cuerpo. Los archivos TTF locales provienen de Google Fonts; los avisos SIL Open Font License 1.1 están junto a ellos en `fonts/`. El sitio no necesita CDN ni conexión para renderizar.

## Recorrido

- `index.html` — portada.
- `concepto.html` — concepto de la casa y relación con paisaje/materiales.
- `villa.html` — fachada, piscina, jardines y pausa interior junto al billar.
- `habitaciones.html` — dos habitaciones, dos terrazas y galería ampliable.
- `entorno.html` — jardines, costa y vistas.
- `experiencias.html` — un día en la villa y encuentros/eventos.
- `contacto.html` — contacto informativo, sin formulario ni reserva transaccional.

El menú y los pies recorren los capítulos y permiten volver a portada. Los enlaces son rutas relativas. Para abrir localmente, basta con abrir `index.html`; si se prefiere servidor, desde la raíz del repositorio: `python3 -m http.server 8766 --bind 127.0.0.1`, y visitar `/prototipos/completos/the-row/`.

## Interacción

- Revelado por recorte de las escenas al entrar en pantalla.
- Parallax vertical pequeño de fotografías principales con ratón/scroll; desactivado para puntero táctil y movimiento reducido.
- Menú de pantalla completa con cierre Escape y foco gestionado.
- Galería de habitaciones con anterior/siguiente, flechas de teclado, Escape y retorno de foco.
- Transición breve entre capítulos, omitida al pedir movimiento reducido.

## Imágenes y derechos

Las fotografías referenciadas están en `../../../assets/`, forman parte del repo y se describen en `docs/assets-inventory.md`. No se añadieron fotos externas. El inventario indica que no constan titularidad ni permisos de publicación; la presencia aquí solo se usa como prototipo interno y no afirma autorización para publicación o distribución. No se muestran personas en las imágenes elegidas y se evita la foto con matrículas visibles.

## Evidencia

Las capturas de validación local, a 1440 × 900 y 390 × 844, y el vídeo del recorrido se guardan en `output/playwright/`. La nota recoge decisiones de observación y procedencia, no reproduce código, fotografías, textos ni identidad de la referencia.

Verificación realizada el 22/12/2026 con Playwright CLI 0.1.27 y Chromium contra `http://127.0.0.1:8766/prototipos/completos/the-row/`: las siete páginas dieron HTTP 200; el chequeo de rutas encontró todos los `href`, `src`, CSS, JS y favicon; las imágenes cargaron y los siete viewports móviles no desbordaron 390 px. Se probó menú, Escape, galería, flecha derecha y devolución del foco. Con movimiento reducido, las escenas quedaron visibles y la transición se redujo a `0.01ms`. Consola sin errores tras añadir favicon local. Revisión visual independiente: sin defectos bloqueantes.

El CLI bloquea la navegación `file://`, así que no permitió observar la apertura por doble clic en este entorno. Se verificó el recorrido completo con el servidor estático temporal de Python indicado arriba. Los HTML, imágenes, fuentes y rutas siguen siendo relativos y locales; el servidor no forma parte del prototipo.
