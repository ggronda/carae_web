# EXN-264 · Villa Carae inspirada en principios editoriales

**Visita y captura de referencia:** 2026-12-22 · Playwright CLI 0.1.27 + Chromium · primera vista 1440 × 900 y móvil 390 × 844. URL: [vincentvanduysen.com](https://vincentvanduysen.com/).

## Observación pública

- La portada mostró marca/título y una navegación desplegable organizada en Interior, Architecture, News, Info y Monographs. Las categorías principales conducen a subcategorías y páginas de proyecto. El patrón observado es un índice simple de destinos, más que una sucesión de llamadas promocionales.
- El snapshot expuso las familias cargadas `CustodiaPro-NormalWeb` y `News Gothic Std` en pesos/estilos regulares, negritas e itálicas. Se registra como observación técnica del navegador; no se reutilizaron sus archivos ni se infiere su licencia.
- Contraste editorial observado: una serif de carácter en marca y titulares frente a una sans de señalética/navegación. El snapshot no permitió medir escala/tracking de manera fiable; no se atribuyen valores de CSS a la fuente.
- El primer snapshot solamente mostraba el banner; una evaluación del DOM posterior sí reveló todos los enlaces. Las capturas internas de referencia están en `../../output/playwright/EXN-264-referencia-desktop.png` y `../../output/playwright/EXN-264-referencia-mobile.png`.
- Diagnóstico referenciado por el addendum: `docs/auditoria-visual-fase2.md` no está en este checkout ni en `main`. Se utilizaron el briefing visual local (`docs/brief-visual.md`), el inventario (`docs/assets-inventory.md`) y el ensayo de familias (`prototipos/estudios/tipografia/`).

## Decisiones para Carae

1. La navegación del referente se traduce a siete capítulos con números, títulos descriptivos y retorno desde cada página.
2. Se mantiene una pareja serif/sans, Libre Caslon Text + Manrope, ambas bajo OFL 1.1 y servidas desde archivos locales.
3. La composición parte del material Carae disponible: fachada, casa sobre la ladera, relación interior-terraza, jardín y costa. Cada capítulo usa escala/alineación distinta: portada asimétrica, concepto con imagen desplazada, villa con galería, habitaciones en díptico vertical, costa en apertura fotográfica, experiencias con bloques de texto desfasados y contacto con lectura de coordenadas.
4. El movimiento se limita a capas de imagen, apertura del menú, entrada de capítulos, detalle de habitación y galería. El scroll sigue nativo y se respeta movimiento reducido.
5. El inventario no registra derechos de publicación de las fotos; no se añadieron medios externos y queda pendiente validar permisos antes de cualquier distribución pública.

## Fuentes

- Referencia pública, observación directa en Chromium el 22-12-2026: [sitio de Vincent Van Duysen](https://vincentvanduysen.com/).
- Pareja y licencias: metadatos de [Libre Caslon Text](https://github.com/google/fonts/tree/main/ofl/librecaslontext) y [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope); se conservan ambos textos OFL en la carpeta `fonts/` del prototipo.
- Imágenes: archivos existentes bajo `assets/`, descritos en `docs/assets-inventory.md`; no hay titularidad/licencia documentada en el workspace.
