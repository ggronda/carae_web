# Aman · interpretación Carae

## Referencia consultada

- URL: https://www.aman.com/
- Fecha de consulta: 20 de diciembre de 2026.
- Acceso: abrió en Playwright CLI con Chromium. La página cargó su portada; durante la visita el sitio registró errores y avisos de consola, pero la navegación y el contenido principal fueron visibles.
- Fuente documental del encargo: issue EXN-252 y documento de Linear «03 · Benchmark de referencias y decisiones de interacción». El PPT «Estudio Amania» y sus comentarios originales no están disponibles en el workspace ni aparecieron en la búsqueda de Drive accesible. Por eso no atribuyo al PPT una cita literal: la síntesis verificable del brief del issue pide atender a marca/logotipo, fotografía, calma y naturaleza, y toma el sonido ambiental como idea.

## Hallazgos observados

- La portada pública combina una cabecera compacta, reserva como acción visible y una pieza audiovisual que domina el primer plano.
- La página continúa con módulos editoriales de destinos y experiencias, con fotografía como elemento principal.
- El movimiento y el video forman parte de la entrada actual observada. No se trasladan: Carae usa fotografías estáticas y no reproduce audio ni video ajenos.

## Decisiones propias

- **A · La casa, primero:** foto panorámica de Carae, texto corto sobre la imagen y una sola invitación a continuar.
- **B · Dejar espacio:** superficie cálida con titular amplio y una foto secundaria vertical; baja el volumen de la imagen y deja más aire alrededor de la marca.
- Se usan las fotos locales `assets/vistas_de_dia_balcon.jpg` y `assets/jardin_suculentas_hacia_abajo.jpg`. El inventario del repo no confirma sus derechos de publicación; son recursos existentes del proyecto incluidos aquí para evaluación interna del prototipo.
- La idea de sonido se expresa mediante el ritmo visual y el silencio entre bloques, sin audio. Las variantes cambian por botón, también con teclado, y respetan `prefers-reduced-motion`.

## Abrir y capturas

Abre `index.html` directamente en un navegador moderno. Los botones A y B alternan las composiciones; la página se adapta a pantallas pequeñas.

Capturas del prototipo (Playwright CLI, Chromium):

- `capturas/escritorio.png` y `capturas/escritorio-b.png` — variantes A y B, viewport 1440 × 1000.
- `capturas/movil-a.png` y `capturas/movil-b.png` — variantes A y B, viewport 390 × 844.
