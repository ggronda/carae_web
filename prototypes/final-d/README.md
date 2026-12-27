# Villa Carae · Propuesta D

## Dirección: la línea de marea

La navegación es una línea de horizonte que enlaza **la casa**, **las estancias**, **la costa** y **la consulta**. Cada nombre ocupa un punto de la línea y conduce a una escena; las páginas interiores marcan el punto actual con “Estás aquí”. Es una guía editorial abstracta, no un plano ni una afirmación sobre la distribución de la villa.

En escritorio, la línea cruza la fotografía de apertura y hace visibles los cuatro destinos desde la primera escena. En móvil se pliega en una lista vertical accesible que acompaña el scroll. La persona puede volver al inicio desde el nombre Carae, avanzar con el enlace de capítulo o saltar directamente a la demo de estancia.

La página se cuenta como un recorrido visual: piscina y horizonte al entrar; arquitectura, habitaciones y costa en escenas interiores con composiciones distintas. La escala de las fotografías y los cambios de escena dan ritmo cinematográfico. No hay sonido ni vídeo de stock; la navegación y la consulta siguen funcionando sin animación. View Transitions y el zoom de entrada se reducen cuando se solicita movimiento reducido.

## Sistema visual

- **Color:** azul tinta `#172f34`, sombra atlántica `#10252a`, agua profunda `#244a50`, sal `#f3f0e7`, piedra `#d6cfbf` y dorado `#d5b879` como acento puntual.
- **Tipografía:** Bodoni Moda para titulares y Sora para navegación, lectura y controles; archivos locales WOFF2. Las fuentes se distribuyen bajo SIL Open Font License 1.1: [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda), [Sora](https://fonts.google.com/specimen/Sora), [OFL](https://openfontlicense.org/).
- **Composición:** la apertura presenta la ruta completa; cada capítulo cambia la escala, el encuadre y la relación entre imagen y texto. No se usa un mosaico de accesos ni un mapa de la casa.
- **Contenido:** se mantiene dentro de los datos del brief y del inventario. La consulta no comprueba disponibilidad, no envía datos ni cobra.

## Fotografía y límites de derechos

Las imágenes son fotografías locales del inventario del repo, servidas desde `assets/`: piscina infinita, fachada, interior de habitación, terraza, vistas y detalles de arquitectura. Se eligieron encuadres sin las personas ni las matrículas que el inventario señala como pendientes de revisión. No se descargaron imágenes, música ni vídeo; los MP4 disponibles no se usaron porque no están previsualizados ni tienen derechos documentados.

El inventario compartido no confirma titularidad ni permisos de publicación de estas fotografías. El resultado sirve como prototipo interno y **no está despejado para publicación** hasta que el operador confirme los derechos de cada archivo. No se presenta la procedencia local como autorización.

## Interacción y acceso

- Los cuatro destinos están disponibles sin abrir un menú; los enlaces conservan nombres claros y foco visible.
- La marca vuelve a `index.html`; cada capítulo ofrece una continuación y la consulta; el enlace “Continuar el recorrido” desplaza a la escena siguiente.
- Las páginas enlazadas usan View Transitions si Chromium las soporta y si la persona no ha pedido movimiento reducido.
- La demo de consulta valida llegada y salida, actualiza el mínimo de salida, permite elegir huéspedes y muestra estados de revisión y confirmación locales.
- `prefers-reduced-motion` desactiva el zoom y el scroll suave. No hay sonido automático.

## Revisión visual en dos rondas

Fecha: 2026-12-27. Navegador: Playwright CLI 0.1.27 con Chromium. Servidor temporal: `python3 -m http.server 4173 --bind 127.0.0.1`. Viewports: 1440 × 900 y 390 × 844. Evidencia local temporal (ignorada por Git): `output/playwright/before/`, `output/playwright/round-1/`, `output/playwright/round-2/` y `output/playwright/after/`.

### Ronda 1 · sustituir el patrón anterior y corregir el primer recorrido

La captura anterior (`before/home-1440.png`, `before/home-390.png`) mostraba una portada editorial reconocible y una sección de cuatro portales fuera del primer encuadre. En el primer pase nuevo, la línea sobre la fotografía hacía visible la idea en escritorio (`round-1/home-1440.png`), pero en móvil el cuarto destino quedaba por debajo del encuadre (`round-1/home-390.png`). En el capítulo de concepto, la línea también comenzaba demasiado abajo y el titular rozaba el final de la escena (`round-1/concepto-1440.png`).

**Corrección:** compactar la lista vertical móvil para mostrar los cuatro destinos en la escena inicial; reducir la altura de las aperturas interiores para adelantar la línea de orientación. La recaptura de ronda 1 registra el cambio en `round-1/home-corrected-390.png` y `round-1/concepto-corrected-1440.png`.

### Ronda 2 · afinar escala, contraste y lectura

La inspección de las cinco rutas confirmó el nuevo recorrido, pero encontró descripciones interiores demasiado cerca del borde inferior, un tratamiento cursivo repetido en todos los titulares y contraste débil para el acento cálido sobre superficies claras. El último destino interior también quedaba junto al borde inferior del viewport móvil. Una medición de los nodos y el SVG mostró que la curva cruzaba algunas palabras en vez de pasar por los puntos de destino.

**Corrección:** subir y reducir los titulares interiores; reservar el acento cálido para la entrada y el destino activo; usar tinta azul oscura en etiquetas sobre sal y piedra; dar una banda de lectura oscura a los pies de foto; compactar el menú vertical de interiores; alinear la curva con los cuatro nodos.

La inspección final cubrió las cinco rutas en escritorio y móvil. Capturas finales: `after/home-1440.png`, `after/home-390.png`, `after/concepto-1440.png`, `after/concepto-390.png`, `after/villa-1440.png`, `after/villa-390.png`, `after/entorno-1440.png`, `after/entorno-390.png`, `after/reserva-1440.png` y `after/reserva-390.png`. En Chromium se recorrió el scroll, se forzó la carga de las imágenes diferidas, se verificaron enlaces internos HTTP 200 y no se observó desbordamiento horizontal ni mensajes de consola.

### Valoración visual

**86/100**, según la guía de siete dimensiones de `visual-design-review`:

- **Identidad y originalidad — 18/20:** la línea de marea convierte la orientación en la idea principal y está ligada al horizonte y al recorrido real de la villa.
- **Composición y dirección — 17/20:** cada página cambia de escala y relación entre imagen y texto; el primer encuadre aún privilegia el titular sobre la ruta.
- **Tipografía y jerarquía — 13/15:** Bodoni Moda y Sora tienen funciones distintas; titulares y controles conservan jerarquías claras.
- **Fotografía y recursos — 12/15:** hay fotografía local real y encuadres revisados; los derechos de publicación siguen pendientes.
- **Movimiento e interacción — 12/15:** transiciones y zoom responden al recorrido, con reducción de movimiento respetada; el prototipo no incluye vídeo ni audio.
- **Responsive — 9/10:** destinos táctiles visibles y scroll natural a 390 px, sin desbordamiento lateral.
- **Consistencia entre páginas — 5/5:** la misma línea mantiene orientación y estado mientras cada escena conserva una composición propia.

## Uso local

Desde la raíz del repo, sirve el sitio estático con `python3 -m http.server 4173 --bind 127.0.0.1` y abre `/prototypes/final-d/index.html`. Para inspeccionar con el CLI instalado, usa `playwright-cli open http://127.0.0.1:4173/prototypes/final-d/index.html --browser chromium`, `playwright-cli resize 1440 900` y `playwright-cli screenshot --filename=output/playwright/after/home-1440.png`. La demo de fechas permanece local y temporal.
