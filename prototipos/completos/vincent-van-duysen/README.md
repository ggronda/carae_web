# Villa Carae — recorrido completo

Abrir `index.html` directamente en un navegador moderno. El sitio usa HTML, CSS, JavaScript, fotografías del directorio `assets/` del repositorio y fuentes locales. No requiere red, servidor, formulario ni servicio externo.

## Recorrido

- `index.html` — portada y paseo visual.
- `concepto.html` — casa, ladera, materiales y jardín.
- `villa.html` — espacios compartidos, terrazas, piscina, solárium y galería ampliable.
- `habitaciones.html` — las dos habitaciones del briefing, sus terrazas y detalles desplegables.
- `entorno.html` — Atlanterra, el jardín y la costa.
- `experiencias.html` — estancia y encuentros, con consulta directa sin prometer servicios.
- `contacto.html` — ubicación de referencia e información para contacto; sin formulario ni dirección inventada.

El menú fijo enlaza todos los capítulos desde cualquier página. El pie y el vínculo “Volver” de cada capítulo permiten regresar o seguir el recorrido.

## Interacción

El menú se abre como un telón editorial, admite Escape y conserva el foco. Las escenas amplias tienen una deriva vertical corta al desplazarse. Los capítulos aparecen al entrar en lectura; ambas habitaciones despliegan notas propias; la galería de villa se amplía en un diálogo nativo con botones, flechas de teclado, tacto y Escape. `prefers-reduced-motion` elimina movimiento no esencial.

## Medios y tipografía

Las fotografías son medios ya presentes en `../../../assets/`; no se descargaron imágenes de la referencia. Su titularidad y permisos de publicación no constan en `docs/assets-inventory.md`; confirmar la autorización antes de distribuir medios o publicar el sitio.

Pareja tipográfica Libre Caslon Text + Manrope. Las cuatro fuentes TTF se sirven localmente; los avisos OFL 1.1 están junto a cada familia en `fonts/`. Catálogo y procedencia: [Libre Caslon Text](https://github.com/google/fonts/tree/main/ofl/librecaslontext) y [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope). Descargadas de `fonts.gstatic.com` el 22-12-2026. La licencia completa se conserva en `fonts/OFL-Libre-Caslon-Text.txt` y `fonts/OFL-Manrope.txt`.

## Dirección y observaciones

La referencia pública presenta una identidad editorial de contraste serif/sans y una navegación de categorías que despliega rutas de proyecto. La respuesta para Carae organiza siete capítulos numerados, con retorno local visible y composición distinta en cada uno. La fotografía local define la escala y el ritmo; la tipografía mantiene títulos amplios y la lectura funcional contenida. No se reutiliza código, imagen, logotipo ni texto de la referencia. El análisis y las fuentes de visita están en `../../../docs/research/EXN-264-vincent-van-duysen.md`.

## Evidencia de revisión

Las capturas de las siete páginas a 1440 × 1000 y 390 × 844, el vídeo corto de recorrido y las capturas internas de referencia están en `../../../output/playwright/`. El recorrido se grabó en `output/playwright/vincent-van-duysen/recorrido.webm`.

En la revisión navegada independiente se recorrieron el menú, el diálogo de galería con flechas y Escape, el detalle de una habitación y el modo de movimiento reducido. No se observó desbordamiento horizontal ni errores de consola. Para capturar una página completa con movimiento normal, primero desplazarla para que entren las escenas de revelado; en una captura previa al scroll, la segunda habitación puede seguir oculta hasta alcanzar su posición.
