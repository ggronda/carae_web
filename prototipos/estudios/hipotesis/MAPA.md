# EXN-240 · Mapa de hallazgos y experimentos

**Síntesis de EXN-236–239** · 20 de diciembre de 2026

Este inventario mantiene varias lecturas en paralelo. Las referencias aportan preguntas sobre ritmo, escala, jerarquía y orientación; sus diseños y medios no se reproducen. Las capturas describen visitas puntuales y no verifican código ni comportamientos que no se observaron.

## Hallazgos cruzados

| Hallazgo de las sesiones | Lectura aplicable a Carae | Pregunta abierta |
| --- | --- | --- |
| 236 · La apertura puede ser inmersiva a sangre o una imagen enmarcada; ambas separan el primer plano del contenido que sigue. El control de audio y una alternativa quieta importan cuando hay vídeo. | El hero puede funcionar como umbral continuo o como objeto editorial. Probar primero una imagen propia fija y movimiento que no comunique información por sí solo. | ¿La inmersión sitúa mejor que el marco? ¿Qué pasa cuando el recorte es vertical? |
| 237 · Las voces serif/sans pueden repartirse por función; asimetría y cambio de escala sostienen una secuencia sin depender de muchos efectos. | La tipografía y los pies pueden orientar la escena; el contraste de escala puede conducir del detalle al paisaje. | ¿Una serif cálida mejora el tono sin restar claridad a navegación y textos breves? |
| 238 · Telón, deriva limitada y ampliación de detalle son gestos distintos; solo se deben atribuir efectos a lo que se pudo observar. | Un gesto puede revelar una imagen, acompañar scroll o invitar a mirar detalle. El scroll sigue siendo natural y el estado reducido debe ser equivalente. | ¿Qué gesto suma profundidad sin competir con la arquitectura? |
| 239 · Menú ligero, alternativas de estancia juntas y CTA separado del relato son patrones distintos. Dos referencias no cargaron y no aportan conclusión visual. | Identidad, orientación y acción pueden tener jerarquías separables; una pareja de módulos puede compararse en contexto. | ¿Conviene una entrada narrativa, una secuencia editorial o comparación simultánea? |

## Matriz de experimentos

Cada clave abre su ficha y su captura de escritorio/móvil dentro de una carpeta exclusiva. Los pares están agrupados por intención, pero ambos permanecen disponibles para cambiar la lectura.

| Prototipo | Variante | Tipografía | Disposición e imagen | Movimiento que se ensaya | Pregunta de contraste |
| --- | --- | --- | --- | --- | --- |
| A · Cinematic Calm | [01 · Horizonte abierto](A/variantes/01-horizonte-abierto/index.html) | Cormorant Garamond + Manrope | Ilustración de paisaje a sangre, título centrado | Entrada lenta de escala; se detiene con movimiento reducido | ¿La continuidad inmersiva conserva mejor la calma? |
| A · Cinematic Calm | [02 · Umbral enmarcado](A/variantes/02-umbral-enmarcado/index.html) | Source Serif 4 + Work Sans | Campo con margen y caja tipográfica desplazada | Entrada suave; escala mínima al hover, prescindible | ¿El marco explica mejor dónde termina la navegación? |
| B · Editorial Stillness | [03 · Frase solapada](B/variantes/03-frase-solapada/index.html) | Libre Caslon Text + DM Sans | Imagen amplia tras una cartela opaca y breve | Revelación por entrada, sin depender de hover | ¿El solape conecta voz y paisaje sin taparlo? |
| B · Editorial Stillness | [04 · Corte asimétrico](B/variantes/04-corte-asimetrico/index.html) | Fanwood Text + Work Sans | Eje de texto y campo visual corrido | Pulso de aparición corto y estable | ¿La tensión asimétrica mejora el ritmo editorial? |
| C · Spatial Motion | [05 · Índice de capas](C/variantes/05-indice-de-capas/index.html) | Cormorant Garamond + Inter | Paisaje arriba; etiqueta, capítulo y nota en banda inferior | Entrada de imagen; desplazamiento vertical nativo | ¿Un índice visible orienta sin añadir controles? |
| C · Spatial Motion | [06 · Díptico de estancia](C/variantes/06-diptico-de-estancia/index.html) | Source Serif 4 + DM Sans | Dos campos contiguos para interior / horizonte | Zoom suave local al hover/foco | ¿La comparación simultánea facilita imaginar la estancia? |

## Criterios para leer, no elegir

- Comparar en el mismo viewport el peso del titular, área de imagen, lectura del pie y relación entre rótulo y acción.
- En escritorio observar equilibrio y escala; en móvil comprobar el orden vertical, altura ocupada y que el título no dependa de solapes delicados.
- El movimiento es ornamental. `prefers-reduced-motion` elimina animaciones y transiciones; el contenido queda visible desde el primer estado.
- No se declara ganador ni se bloquea una referencia. Los grupos A/B/C son marcos de exploración, no fases de aprobación.
- El arte SVG usado en estos ensayos está dibujado para el estudio tipográfico local. Se omiten fotografías del inventario porque su titularidad y permisos no constan. Antes de reemplazarlo por fotos o vídeo, confirmar derechos y consentimiento cuando corresponda.

## Límites de evidencia

- Las sesiones observaron webs en una fecha y con capas de consentimiento o carga parcial; esos estados limitan las conclusiones de composición.
- En EXN-237, Vincent Van Duysen mostró una página casi vacía y 7132 quedó en verificación Cloudflare; en EXN-239, Six Senses y The Madrid EDITION devolvieron 403. No se les asigna un patrón.
- EXN-238 no verificó mediante secuencia el parallax o el zoom observado en controles; los gestos trasladados aquí se etiquetan como experimento Carae, no como réplica comprobada.
- Estos seis ensayos comparten una ilustración vectorial original para aislar composición, tipografía y movimiento. No cubren todavía cómo fotografía real, color o vídeo cambiarían las lecturas.
