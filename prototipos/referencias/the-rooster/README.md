# The Rooster Antiparos → Carae

Exploración independiente de portada y recorrido editorial. Abrir `index.html` directamente en un navegador; no necesita servidor ni instalación. Las fotografías usan archivos locales existentes en `assets/`.

## Referencia

- URL: https://theroosterantiparos.com/
- Fecha de nota: 20 de diciembre de 2026.
- Fuente cliente: documento 03 de Linear, «Benchmark de referencias y decisiones de interacción». Diapositivas 5 y 9: aparece como referencia adicional, sin instrucciones específicas.
- Acceso de esta revisión: la apertura web mostró una pantalla de verificación; Playwright Chromium abortó la navegación con `net::ERR_ABORTED`. Por eso no se atribuyen rasgos como observación nueva de esta visita.
- Observación previa registrada en `docs/research/exn-239-ux-habitaciones-menu.md` (Playwright CLI, Chromium; 1440 × 1000 y 390 × 844): frase de marca de gran tamaño y entrada “Discover” en el hero; menú con numerosos destinos y subdestinos; recorrido con apartados de estancia, comida y bienestar. Se recoge como evidencia previa del workspace, no como comentario del PPT.

## Hallazgos y lectura propia

1. **Hallazgo previo:** el inicio priorizaba una frase de marca y una entrada a descubrir el lugar. **Decisión Carae:** ensayar una frase de llegada sobre una fotografía propia de terraza y mar; el CTA invita a explorar, con escala y redacción propias.
2. **Hallazgo previo:** un menú amplio agrupaba distintas áreas de una oferta de hospitalidad. **Decisión Carae:** reducirlo a casa, jardín y mar, y una acción de estancia; la variante de recorrido alterna imágenes locales de jardín y arquitectura en lugar de replicar categorías ajenas.

Las dos propuestas son hipótesis visuales, no una copia de textos, imágenes, código ni apariencia de la referencia:

- **01 · El umbral:** foto panorámica, frase grande y una invitación clara.
- **02 · El recorrido:** jerarquía editorial en fondo cálido y una secuencia asimétrica de jardín y escalera.

## Capturas propias

- `output/playwright/the-rooster-carae-desktop.png` — 1440 × 1000, variante 01.
- `output/playwright/the-rooster-carae-mobile.png` — 390 × 844, variante 02.

Se tomaron con Playwright CLI contra la página local. La tipografía usa familias serif y sans-serif disponibles en el sistema, sin descargas externas. El movimiento de entrada es breve y se desactiva con `prefers-reduced-motion`.
