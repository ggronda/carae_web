# EXN-239 · Habitaciones, menú y recorridos

**Visita:** 20 de diciembre de 2026 · Playwright CLI 0.1.27 · Chromium

**Viewports:** escritorio 1440 × 1000 px; móvil 390 × 844 px. Las capturas son de página completa y se guardan en `output/playwright/`. No se descargaron imágenes ni se copió código de las referencias. Las observaciones describen lo que cargó en el navegador; las propuestas para Carae son hipótesis de diseño.

## Referencias observadas

| Referencia y URL | Navegador | Observación de pantalla/DOM | Capturas |
| --- | --- | --- | --- |
| [Six Senses Ibiza](https://www.sixsenses.com/) | 403 en escritorio y móvil: el borde de acceso respondió “Access Denied”. No se observó el sitio. | Sin hallazgo visual; no inferir diseño a partir del bloqueo. | [desktop](../../output/playwright/six-senses-ibiza-desktop.png) · [móvil](../../output/playwright/six-senses-ibiza-mobile.png) |
| [Hôtel Particulier Montmartre](https://www.hotelparticulier.com/en/) | Cargó en ambos viewports. Apareció una barra de cookies. | La cabecera usa un botón de menú discreto y el logotipo. La sección de suites pone una breve introducción antes de enlaces individuales; se ven opciones numeradas y un CTA de reserva aparece en el bloque de restaurante. La página combina espacios editoriales de imagen y texto. | [desktop](../../output/playwright/hotel-particulier-desktop.png) · [móvil](../../output/playwright/hotel-particulier-mobile.png) |
| [Casa Angelina](https://www.casangelina.com/) | Cargó en ambos viewports. La pantalla contenía avisos de cookies y suscripción. | La cabecera hace visible “book now” junto a accesos sociales/contacto. La página reúne experiencias, servicios y estancias en un recorrido largo con enlaces a detalles; el CTA directo permanece separado de la navegación editorial. | [desktop](../../output/playwright/casa-angelina-desktop.png) · [móvil](../../output/playwright/casa-angelina-mobile.png) |
| [Casa Cuenca](https://casacuenca.mx/en/) | Cargó en ambos viewports. | Cabecera con “BOOK NOW”. La sección de cuartos muestra Clásica, Terraza y Presidencial como módulos consecutivos con descripciones, imágenes/enlaces y diferencias de uso; el orden vertical mantiene juntas las alternativas y sus detalles. | [desktop](../../output/playwright/casa-cuenca-desktop.png) · [móvil](../../output/playwright/casa-cuenca-mobile.png) |
| [The Rooster Antiparos](https://theroosterantiparos.com/) | Cargó en ambos viewports; banner de consentimiento. | El hero da prioridad a una frase de marca de gran tamaño y a una entrada “Discover”. El menú contiene muchos destinos y subdestinos; la página continúa con secciones de estancia, comida y bienestar. La amplitud del menú transmite el tamaño de la oferta, pero requeriría síntesis para Carae. | [desktop](../../output/playwright/the-rooster-desktop.png) · [móvil](../../output/playwright/the-rooster-mobile.png) |
| [The Madrid EDITION](https://www.editionhotels.com/madrid/) | Redirigió a Marriott y respondió 403 en escritorio y móvil (“Access Denied”). No se observó el sitio. | Sin hallazgo visual; no inferir diseño a partir del bloqueo. | [desktop](../../output/playwright/madrid-edition-desktop.png) · [móvil](../../output/playwright/madrid-edition-mobile.png) |

Las capturas de página completa de Hôtel Particulier y Casa Angelina muestran zonas blancas extensas: el navegador no llegó a cargar parte del contenido diferido. Se contrastaron esas áreas con el árbol accesible de página, que sí expone sus secciones y enlaces. Las páginas bloqueadas muestran únicamente la respuesta 403.

## Hallazgos y posibles traducciones para Carae

1. **Menú liviano y claro:** observado en Hôtel Particulier, con un botón de menú en la cabecera; Casa Angelina separa su CTA “book now” del conjunto de enlaces editoriales. **Hipótesis Carae:** mantener identidad y secciones en una franja sencilla, y distinguir el CTA por forma/posición, sin abrir otra capa de navegación en el prototipo.
2. **Alternativas en el mismo contexto:** observado en Casa Cuenca, que presenta varios tipos de habitación en bloques consecutivos, cada uno con texto e imagen. **Hipótesis Carae:** una composición paralela permite decidir por contraste rápido; una secuencia alterna sirve si las fotos necesitan más espacio.
3. **La imagen puede organizar el recorrido:** observado en la mezcla de bloques de suites, restaurante y jardín de Hôtel Particulier y en las secciones amplias de The Rooster. **Hipótesis Carae:** alternar una vista interior amplia con una vista exterior más vertical para crear un ritmo, dejando una versión paralela igualmente visible para comparar.
4. **CTA con jerarquía sin dominar:** observación: Hôtel Particulier coloca reservar dentro del módulo de restaurante; Casa Angelina y Casa Cuenca muestran “book now” en cabecera. Son estrategias distintas. **Hipótesis Carae:** probar enlace ligero junto a cada estancia y reservar el botón de mayor contraste para el final del recorrido.
5. **Más menú no equivale a mejor orientación:** The Rooster muestra muchas subsecciones temáticas; Casa Cuenca hace más visible el grupo de cuartos con solo unos pocos destinos principales. **Hipótesis Carae:** priorizar Inicio → Habitaciones → Contacto como ruta de prueba; las demás páginas permanecen en la navegación general.

## Ensayo propio en Carae

En `habitaciones.html` se dejaron dos composiciones con fotografías locales ya existentes: una comparación paralela de igual escala y una secuencia asimétrica interior → vistas. El texto y las etiquetas indican **ensayo**, no nombres ni categorías confirmadas de habitaciones. Al final se dibuja la ruta Inicio → Habitaciones → Contacto y se diferencia un CTA de exploración del enlace de continuación a Contacto.

El inventario local no acredita licencias de las fotografías. Se usaron solo los recursos ya presentes en el workspace para este laboratorio; su publicación externa requiere confirmar derechos. No se editaron carpetas de otros tickets.

## Ejecución

- Comprobación y apertura: `npx --yes --package @playwright/cli playwright-cli --version` (0.1.27), `playwright-cli open … --browser chromium`.
- Navegación con `goto` y revisión con `snapshot`; capturas `screenshot --full-page` después de fijar 1440 × 1000 y 390 × 844.
- Ensayo propio: servido temporalmente en `127.0.0.1:8765`; Playwright encontró título, navegación y las cuatro imágenes. A 390 px, `scrollWidth` fue 390 px, sin desbordamiento horizontal de página. Se siguió el enlace “Ver las dos propuestas” hasta `#comparativa` y “Continuar a contacto” hasta `contacto.html` en escritorio y móvil.
- Problemas observados: Six Senses y The Madrid EDITION devolvieron 403; sin otra ruta aprobada para inspeccionar sus páginas. Algunas imágenes de carga diferida no aparecen en la captura completa de Hôtel Particulier y Casa Angelina, pero se anotaron sus secciones visibles en el árbol accesible.
