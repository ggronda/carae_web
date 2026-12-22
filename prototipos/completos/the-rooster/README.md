# Villa Carae — luz, piedra, jardín y agua

## Abrir

Abre `index.html` en un navegador moderno. CSS, JavaScript y fotos usan rutas locales y no requieren red ni instalación. Chromium abrió la entrada desde `file://` y mostró el título, enlaces del menú y referencias a CSS/JS e imagen local; la Playwright CLI bloquea ese protocolo. El recorrido visual de las siete páginas se comprobó en Chromium mediante `python3 -m http.server 8765 --bind 127.0.0.1`. La carpeta contiene inicio, concepto, villa, habitaciones, entorno, experiencias y contacto. Cada vista conserva el menú, enlaces al inicio y cierres hacia la siguiente escena.

## Referencia y decisiones

**Referencia:** [The Rooster Antiparos](https://theroosterantiparos.com/), observada en navegador Chromium el 22-12-2026 a 1440 × 900. También se consultaron el ensayo local `prototipos/referencias/the-rooster/` y la auditoría `docs/auditoria-visual-fase2.md` (21-12-2026). La portada de la referencia contrapone una frase de escala amplia y una invitación a descubrir; al seguir el recorrido, la introducción da paso a secuencias editoriales de texto e imagen y a secciones de alojamiento, destino y contacto. El menú reúne destinos y subtemas en un índice extenso. La jerarquía observada combina serif de display grande, etiquetas compactas en mayúsculas y cuerpo sans. La auditoría registró `ACSunn` en el DOM de la referencia; no se reutiliza porque el repositorio no incluye sus archivos ni una licencia aplicable. No se copian su marca, nombres, textos, fotos ni código. En la sesión de referencia aparecieron errores y avisos de consola de sus dependencias externas; no se atribuyen a la propuesta Carae.

La estructura propia recorre luz → piedra → jardín → agua → habitación. Cada página usa su composición y escala; el menú compartido enlaza las siete vistas. El marcador lateral se sincroniza con los capítulos en pantalla, las imágenes seleccionadas desplazan su encuadre suavemente en escritorio, la galería de villa cambia escenas con controles, teclado y gesto táctil, el menú móvil se abre y cierra con Escape, y las habitaciones expanden detalles. Los reveals se omiten con `prefers-reduced-motion` y el desplazamiento del documento se vuelve inmediato.

La propuesta Fanwood Text + Manrope está anotada en la auditoría como combinación posible OFL, pero sus archivos no están disponibles localmente. Esta implementación usa familias serif y sans del sistema como fallback y no descarga fuentes.

## Medios y derechos

Todas las fotografías proceden de `assets/` del repositorio; no se descargó material de The Rooster. `docs/assets-inventory.md` no registra permisos de publicación para esos archivos. Se excluyeron las personas fotografiadas en la piscina y la foto de estacionamiento con matrículas. Las fotografías se mantienen como material de prototipo; confirmar titularidad y permisos antes de distribuir o publicar el sitio.

## Evidencia local

Las capturas actuales de las siete páginas en escritorio (1440 × 900) y móvil (390 × 844) están en `output/playwright/the-rooster/` en la raíz del workspace. `recorrido-current.webm` muestra capítulos, navegación de galería por botón y teclado, detalle de habitación y menú móvil. También se comprobó la ausencia de imágenes rotas y de overflow horizontal a 390 px. El modo `prefers-reduced-motion` mantiene el contenido visible y establece `scroll-behavior: auto`. La consola local quedó sin errores ni avisos en el recorrido observado.
