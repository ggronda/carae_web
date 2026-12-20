# Casa Angelina · interpretación Carae

## Referencia

- URL: https://www.casangelina.com/
- Consulta: 20 de diciembre de 2026, Chromium; viewport de escritorio y revisión del árbol accesible.
- Comentario del cliente recogido en **03 · Benchmark de referencias y decisiones de interacción** (Linear, diapositivas 5 y 9): Casa Angelina es la que **“más encaja”**. El documento describe un hero de vídeo a pantalla completa, la imagen que se reduce al hacer scroll para dar paso a otro plano y tipografía que aparece progresivamente.

## Hallazgos observados

La portada cargó en Chromium. El árbol accesible mostró una invitación a iniciar el recorrido sobre el primer plano, un título construido en grupos de letras y, debajo, una presentación editorial seguida por imágenes y secciones de estancias y experiencias. La navegación deja la reserva separada de los enlaces editoriales. Una capa de cookies y otra de newsletter estaban presentes en la página, así que no se infieren más interacciones del primer estado. La revisión de este ticket no conserva capturas de la web de referencia.

## Decisiones propias

- Composición y texto propios de Carae, con piscina, jardín, casa y horizonte de Ibiza; se usan fotografías y vídeo ya presentes en `assets/`.
- Dos variantes visibles: **Movimiento** reproduce una entrada de vídeo local silenciado; **Quietud** presenta una fotografía fija. Cada una tiene su propio tiempo de transición.
- El plano se contrae gradualmente conforme se avanza hacia la siguiente escena. El título se revela por opacidad y movimiento al cargar la página.
- El vídeo no se reproduce cuando el usuario prefiere movimiento reducido. La fotografía sigue disponible como alternativa.
- Se mantiene navegación por teclado, controles nativos etiquetados y un layout estrecho para móvil.

## Abrir y capturas

Abre `index.html` directamente en un navegador moderno o sirve la raíz del repositorio con `python3 -m http.server 8000` y visita `/prototipos/referencias/casa-angelina/`. La página no necesita instalar dependencias.

Capturas del prototipo tomadas con Playwright CLI el 20 de diciembre de 2026:

- [Escritorio, 1440 × 1000](capturas/escritorio.png), variante Movimiento.
- [Móvil, 390 × 844](capturas/movil.png), variante Quietud.
