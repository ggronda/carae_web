# Six Senses Ibiza · interpretación Carae

## Referencia consultada · 21 de diciembre de 2026

- URL indicada: <https://www.sixsenses.com/es/hotels-resorts/europe/spain/ibiza/>.
- Comentario real de la diapositiva 9, reproducido en EXN-257: “sencillez al seleccionar habitación, pesos de textos e imágenes, aire y descripción”.
- El documento 03 de Linear resume Six Senses como “claridad de selección de suites, jerarquía, aire, fotografía” y propone dos habitaciones en una pantalla, comparación inequívoca y reserva sencilla.
- Chromium con Playwright CLI recibió HTTP 403 al abrir la referencia. La consulta textual devolvió la navegación y contenido general del hotel, pero no permitió observar la interfaz de habitaciones ni verificar el selector concreto. No se copiaron ni descargaron recursos de la referencia.

## Hallazgos y decisiones propias

- El comentario de la diapositiva y el documento 03 orientan la prueba hacia una elección directa, pesos claros, espacio entre elementos y fotografía descriptiva. No se atribuyen estos patrones a una inspección visual actual de la página porque el navegador recibió 403.
- Las dos estancias aparecen juntas con su fotografía principal, una descripción y la imagen de su terraza. “En paralelo” mantiene escala equivalente; “Con pausa” desplaza el balance y cambia la escala de las imágenes.
- En móvil ambas variantes se leen en una columna, con sus respectivas terrazas junto a cada estancia.
- Los radios nativos permiten cambiar la composición sin JavaScript. La hoja de estilos respeta `prefers-reduced-motion`.
- Los textos, nombres y composición son una interpretación original de Carae. Las fotografías proceden del inventario local (`assets/`); los derechos de publicación siguen sin estar documentados en el workspace. Las capturas son de revisión interna.

## Abrir y capturas propias

Abre `index.html` directamente en un navegador moderno. Como alternativa, desde la raíz del repositorio ejecuta `python3 -m http.server 8000` y abre <http://127.0.0.1:8000/prototipos/referencias/six-senses-ibiza/>.

Capturas guardadas el 21 de diciembre de 2026 con Chromium y Playwright CLI 0.1.27, usando una sesión nombrada para aislar el navegador. Las cuatro son capturas de página completa, con viewport de 1440 × 1100 en escritorio y 390 × 844 en móvil:

- `capturas/composicion-en-paralelo-escritorio.png`
- `capturas/composicion-con-pausa-escritorio.png`
- `capturas/composicion-en-paralelo-movil.png`
- `capturas/composicion-con-pausa-movil.png`
