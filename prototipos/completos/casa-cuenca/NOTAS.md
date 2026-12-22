# Casa Cuenca — notas de dirección y validación

## Observación de referencia

- Fuente: https://casacuenca.mx/ — observación Chromium guardada en el trabajo de EXN-271, 21-12-2026; título y contenido identificaron Casa Cuenca.
- La referencia organiza una bienvenida visual y una secuencia de habitaciones, espacios y lectura editorial. Se observó una jerarquía serif/sans y fotografía amplia. No se atribuyen nombres, pesos o tracking exactos a sus fuentes porque no quedaron medidos con evidencia. No se reutiliza código, marca, texto, fotografía ni composición indistinguible.
- Esta interpretación usa una bienvenida tipográfica y fotográfica propia, capítulos asimétricos, geometría dibujada a mano y cambios de escala entre interior, terraza y costa. Los trazos son evocativos, no representan un plano medido.

## Medios y tipografía

- Fotografías Carae desde `assets/` del repositorio. Selección orientada por `docs/assets-inventory.md`: fachada, escalera, jardín, piscina, habitaciones, terrazas y vistas. El inventario general no registra titularidad ni permisos; el propietario confirmó en Linear que las fotos usadas son suyas y autorizó incluirlas en este repositorio público y en una PR. No autorizó desplegar el sitio.
- Libre Caslon Text variable y Work Sans variable, empaquetadas en `fonts/` con avisos SIL Open Font License 1.1. Fuentes: [Libre Caslon Text](https://github.com/google/fonts/tree/main/ofl/librecaslontext) y [Work Sans](https://github.com/google/fonts/tree/main/ofl/worksans). No hay descarga desde CDN.

## Movimiento e interacción

- Menú de capítulos a pantalla completa: abre con botón, gestiona foco, cierra con Escape o botón y devuelve el foco.
- Revelado de imágenes y dibujos de contorno cuando entran en escena; escala y profundidad fotográfica suave con puntero fino.
- Galería de habitaciones: apertura, anterior/siguiente por botones o flechas, cierre con Escape o exterior y diálogo accesible.
- `prefers-reduced-motion` elimina desplazamiento y completa los contornos sin animación. Las rutas siguen siendo enlaces nativos.

## Validación observada

- Fecha: 22-12-2026. Chromium mediante Playwright CLI. Revalidación en `http://127.0.0.1:18766/prototipos/completos/casa-cuenca/index.html`, servido desde la raíz del repo con `python3 -m http.server 18766 --bind 127.0.0.1`; el puerto 18765 ya estaba ocupado.
- Se recorrieron las siete páginas con título, H1 y fotografías locales cargadas. A 1280 × 720 y 390 × 844, `document.documentElement.scrollWidth` fue igual al viewport (1280 y 390); siete páginas sin overflow móvil. Se comprobaron 16, 11, 13, 11, 11, 12 y 11 enlaces locales, respectivamente, con respuestas correctas.
- Menú abierto y cerrado con Escape; el foco vuelve al botón. Galería abierta con teclado, ArrowRight avanzó de `01 / 04` a `02 / 04`, y Escape cerró devolviendo foco al botón de apertura. `prefers-reduced-motion: reduce` quedó activo; la transición inspeccionada fue `1e-05s` (0.01 ms). Consola Chromium: 0 errores y 0 warnings.
- Un segundo agente hizo una revisión visual navegada independiente en una sesión Chromium separada: siete rutas, hojas, scripts y referencias de imagen respondieron; confirmó menú, galería, teclado, cero errores/warnings y ausencia de overflow a 390 px. Señaló que el deck de portada queda estrecho junto al titular en móvil, una composición densa pero intencional; no encontró fallos bloqueantes.
- Capturas de página completa por ruta en `capturas/` para escritorio (1440 px) y móvil (390 px). `recorrido.webm` registra menú, paso a villa, entrada a habitaciones y avance de galería.
- Playwright CLI rechazó explícitamente `file:///…` con `Access to "file:" protocol is blocked`. Esta interfaz no permite verificar apertura directa `file://`; el workspace sirvió todas las rutas desde HTTP local. El sitio usa HTML, CSS, JS, fuentes y medios locales.

## Derechos y publicación

- La autorización del propietario cubre las fotos incluidas, el repositorio público y esta PR. No cubre el despliegue o publicación del sitio web.
- Las fuentes tipográficas incluyen sus avisos SIL OFL locales.

## Apertura

- Abrir `index.html` directamente en un navegador moderno; no se necesita CDN ni backend. Para reproducir la validación HTTP local, desde la raíz del repositorio: `python3 -m http.server 18765 --bind 127.0.0.1`, luego visitar `http://127.0.0.1:18765/prototipos/completos/casa-cuenca/index.html`.
