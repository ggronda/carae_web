# Lartisien · interpretación Carae

## Fuente y comentario documentado

- Referencia: [https://www.lartisien.com/](https://www.lartisien.com/)
- Consulta y capturas de referencia: 21 de diciembre de 2026.
- PPT Estudio Amania, diapositiva 9 (comentario recogido en el issue EXN-255): «primera impresión envolvente, transiciones en salto, fotos emocionales de detalle y exclusividad».
- El documento 03 de Linear amplía la nota de Lartisien como «primera impresión envolvente, imágenes emocionales de detalle, transiciones».

## Hallazgos observados

La página pública abrió en Chromium. En escritorio (1440 × 1000) observé navegación horizontal, portada fotográfica a pantalla amplia con título editorial y controles anterior/siguiente; debajo aparecen historias en tarjetas de tamaños distintos y un pie informativo. En móvil (390 × 844) la navegación se compacta en una franja superior, la portada ocupa la parte inicial y las historias quedan en una columna con bastante separación vertical. Apareció un aviso de privacidad que cerré eligiendo continuar sin aceptar para poder inspeccionar el diseño. Son observaciones de la página pública actual, no una afirmación de que replique literalmente la diapositiva del PPT. Las capturas internas de referencia están en `output/playwright/` dentro de esta carpeta.

## Decisiones propias

- Traducir la entrada envolvente a una fotografía amplia de la fachada de Carae y encadenar piedra, escalera y línea de agua de su inventario local.
- Comparar dos escalas y ritmos: A conserva más aire y una imagen de arquitectura dominante; B acerca los planos, reduce el espacio entre imágenes y acorta la transición al cambiar de variante.
- Mantener textos breves, pies descriptivos y controles disponibles sin depender del movimiento. No se usan recursos ni código de Lartisien.
- Las imágenes son del inventario local de Carae. El inventario no registra sus derechos; confirmar autorización antes de cualquier publicación pública.

## Cómo abrirlo

Abrir `index.html` directamente en un navegador moderno. Las variantes A/B se seleccionan sobre la composición. No requiere servidor ni dependencias. Las capturas propias de escritorio y móvil están en `capturas/`.

## Capturas

- `capturas/carae-lartisien-desktop.png` — viewport 1440 × 1000, página completa, variante A.
- `capturas/carae-lartisien-mobile.png` — viewport 390 × 844, página completa, variante A.
- `capturas/carae-lartisien-variante-b.png` — viewport 1440 × 1000, página completa, variante B.

Las capturas de observación de la fuente pública (no son assets del prototipo) están en `output/playwright/lartisien-escritorio-1440x1000.png` y `output/playwright/lartisien-movil-390x844.png`.
