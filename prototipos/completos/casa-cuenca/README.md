# Carae — Habitar la luz

Sitio editorial autónomo inspirado en una bienvenida visual cálida y en la composición narrativa observada en Casa Cuenca. El contenido, la marca, el código, las fotografías y la composición son propios de Villa Carae; no se reutilizan materiales de la referencia.

## Abrir y recorrer

Abre `index.html` en un navegador moderno. No necesita servidor, instalación, CDN ni conexión a internet para renderizar. El menú contiene las siete rutas de la casa: bienvenida, idea de casa, villa y jardín, habitaciones, isla, encuentros y contacto. Cada vista tiene retorno y enlace al capítulo siguiente.

## Decisiones visuales e interacciones

- La referencia pública `https://casacuenca.mx/` se abrió en Chromium el 21 de diciembre de 2026 (ventana de navegador, 1440 × 900). Se confirmó Casa Cuenca por título y contenido. La experiencia observada combina bienvenida, habitaciones, relato de espacios, contenido de cocina, artículos y contacto. Se toma ese ritmo de bienvenida y capítulos, no sus textos ni servicios. Se observaron jerarquía serif/sans y fotografías amplias; no se infieren nombres, pesos o tracking exactos de fuentes de la web. El recorrido local anterior queda en `../../referencias/casa-cuenca/README.md`.
- Pareja tipográfica local: Libre Caslon Text variable e Work Sans variable, ambas bajo SIL Open Font License 1.1. Los TTF y avisos están en `fonts/`; origen: [Google Fonts, Libre Caslon Text](https://github.com/google/fonts/tree/main/ofl/librecaslontext) y [Google Fonts, Work Sans](https://github.com/google/fonts/tree/main/ofl/worksans).
- Las líneas SVG son gestos orgánicos ilustrativos, no planos ni mediciones. La secuencia de la villa no afirma una distribución arquitectónica.
- Motion propio: apertura coreografiada del menú con retorno de foco y Escape; revelado de contornos y escenas por capítulos al entrar en viewport; cambio de escala y ligera profundidad de las fotos; galería de habitaciones con modal, teclado, anterior/siguiente y cierre táctil.
- `prefers-reduced-motion` quita los desplazamientos y completa los contornos sin depender de animación. Las interacciones tienen botón y alternativa de teclado.
- El billar aparece como concepto indicado en el briefing; la ilustración es abstracta. No se afirman servicios, disponibilidad, tarifas, dirección ni envío de datos. El contacto es informativo y no inventa un correo.

## Medios y derechos

Las imágenes se enlazan mediante rutas relativas a `../../../assets/`, desde el inventario existente del repositorio. Sus descripciones y limitaciones están en `docs/assets-inventory.md`. El inventario no registra titularidad ni permisos de publicación; este prototipo no los presenta como confirmados. Confirmar autorización antes de distribuir las fotos.

## Evidencia

La evidencia de esta revisión se guarda en `capturas/` (siete páginas en escritorio y móvil, además de un recorrido breve). La hoja `NOTAS.md` resume observaciones de la referencia, rutas verificadas y resultados de navegación.
