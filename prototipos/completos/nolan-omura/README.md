# Villa Carae — recorrido Nolan Omura

## Lectura de referencia

- Referencia pública: <https://www.nolanomura.com/>; observada el 21 de diciembre de 2026 con Playwright CLI 0.1.27 y Chromium, escritorio 1280 × 720.
- La página actual se organiza como portfolio fotográfico vertical con navegación numérica y capítulos de apertura, About, Clients, Shop, Gallery y contacto. La imagen y el cambio de escala conducen el recorrido. La captura de la sesión no confirmó un parallax diferenciable.
- En el DOM, «NOLAN OMURA» usó Helvetica W01 Bold a 28 px; «ABOUT», 80 px; los títulos menores, 28 px. El subtítulo usó Helvetica W01 Light a 17 px; navegación Arial a 10 px. El tracking medido por computed style fue normal. Esas fuentes observadas no se incorporan.
- La página mostró overflow horizontal de 19 px en el viewport de 1280 px. La consola de referencia informó dos errores ligados a widgets/analytics externos y un aviso de feature; no impidieron leer el contenido.
- Interpretación para Carae: conservar el paso de escala fotográfica en capítulos y el índice numerado, y dar al movimiento una función de profundidad y orientación. El diseño, los textos, medios y composición son propios de Villa Carae.

## Recorrido implementado

`index.html` contiene siete capítulos enlazados: horizonte, concepto, villa, dos habitaciones, costa, experiencias y contacto. La navegación del encabezado abre el índice; el rail lateral comunica el capítulo activo. La galería de habitaciones avanza con botones, flechas de teclado cuando la galería tiene foco y gesto horizontal táctil. El control «Movimiento» permite congelar el parallax y los reveals; también se respeta `prefers-reduced-motion`.

El sitio usa enlaces relativos y no requiere build, JavaScript externo ni conexión de red para renderizar. Para recorrerlo en el servidor temporal de revisión:

```sh
python3 -m http.server 8899 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8899/prototipos/completos/nolan-omura/index.html`. La entrada también se abrió directamente con Chromium en `file://`; la portada resultante está en `output/playwright/validated-file-inicio-1440x1000.png`. Playwright CLI bloquea ese protocolo, así que las interacciones se comprobaron por HTTP local. El HTML conserva referencias relativas a medios y fuentes.

## Medios y tipografía

- Fotografías: archivos existentes del inventario `assets/` del repositorio; solo se referencian con rutas relativas, no se copian ni descargan. El inventario no documenta titularidad ni permiso de publicación de esos JPEG. Confirmar autorización de cada medio antes de distribuir esta web.
- Familias: Cormorant Garamond e Inter, empaquetadas localmente desde Google Fonts. Sus archivos OFL 1.1 y los avisos correspondientes están en `fonts/`. No se reutiliza ninguna familia del referente.
- No se usan vídeos, servicios de terceros, disponibilidad, precios, formulario ni reserva real.

## Interacciones y evidencia

- Capas de scroll medidas (hasta ±18 px en escritorio y menos en móvil), reveal/recorte al entrar en capítulos, progreso del índice, menú por capas y galería navegable.
- Revisión en Chromium local el 22-12-2026: escritorio 1440 × 1000 y móvil 390 × 844. Los siete capítulos y sus imágenes cargaron, los anchors internos resolvieron, Cormorant e Inter se cargaron localmente, y la consola no registró errores ni avisos. `document.documentElement.scrollWidth` fue 390 px en móvil. Menú, navegación a Habitaciones, botones y flecha de teclado de la galería, control de movimiento y emulación de `prefers-reduced-motion` se ejecutaron.
- Capturas de capítulos en escritorio y móvil, portada directa, estado de interacción y recorrido corto: `output/playwright/validated-*.png` y `output/playwright/validated-recorrido.webm`.
- Revisión secundaria navegada en Chromium: no encontró defectos visuales bloqueantes; confirmó el recorrido en ambos viewports, imágenes y controles. Su CLI bloqueó `file://`; la apertura directa se verificó aparte con Chromium local.
- No se conserva una captura de la página pública como recurso de esta entrega; las observaciones anteriores describen únicamente lo visto en el navegador.
