# Villa Carae · 7132 reinterpretado

## Guion y decisiones

El sitio organiza la casa como un paseo de seis capítulos: inicio, lugar, villa, habitaciones, horizonte, reunión y contacto. La entrada presenta la fachada y una frase breve; después alterna arquitectura completa con detalles de material, mantiene las dos habitaciones a la vista en una misma composición y lleva el recorrido hasta la costa. Cada página tiene una estructura propia y el menú conserva el mapa completo.

La referencia consultada fue [7132.com/en](https://7132.com/en/), abierta el 21 y el 22 de diciembre de 2026 con Playwright CLI 0.1.27 y Chromium. Chromium recibió HTTP 403 (Cloudflare); el lector web pudo mostrar la navegación, CTA de llegada, galería y grupos de hotel/experiencias. Observaciones: menú global compacto; “Contact & Arrival” separado de secciones editoriales; galería después de una portada amplia; recorrido agrupado por temas. No se pudo medir su tipografía, pesos o tracking con evidencia visual fiable y no se infieren. No se copiaron textos, imágenes, código ni marca. La referencia previa [EXN-271](https://linear.app/exnaturalist/issue/EXN-271/fase-2-urgente-auditoria-visual-del-repo-y-planificacion-de-14-webs) nombra `docs/auditoria-visual-fase2.md`, pero ese archivo no estaba presente en este checkout; se usaron el addendum del issue y las notas locales de investigación/editorial.

Para Carae se eligió una serif de sistema de alto contraste para titulares y una sans para navegación, pies y lectura funcional. CSS propone Georgia/Times y Arial/Helvetica; el navegador puede sustituir por tipografías instaladas. No se empaquetan fuentes, no hay descargas ni solicitudes externas, y no se atribuye una familia de letra al sitio de referencia. La dirección se apoya en una cubierta monumental, pausas de papel cálido, asimetrías, detalles ampliables, subtítulos espaciales y secuencias de escala. No es una reproducción de 7132.

## Interacción

- Menú desplegable con transición de recorte, estado accesible, foco inicial, cierre con Escape y enlaces directos.
- En habitaciones, los controles destacan alternativamente una estancia y la terraza sin esconder la segunda; ambos paneles permanecen presentes.
- Detalles y fotografías seleccionadas se abren en una galería modal con cierre por Escape, botón o fondo.
- En portada, una deriva de profundidad corta acompaña el scroll. Se limita y se desactiva con `prefers-reduced-motion`.
- Algunas secciones entran con desplazamiento breve al aparecer en pantalla; la opción de movimiento reducido las deja visibles sin transición.

## Fotografías, derechos y afirmaciones

Se copiaron al directorio `media/` doce fotografías ya existentes en `assets/`: fachada frontal, fachada baja izquierda, escalera, piscina/interior, jardín de suculentas, jardín descendente, interior de habitación, interior con vistas, piscina, balcón, mirador y losas de piedra. Son copias locales para abrir el prototipo sin red. Aunque `docs/assets-inventory.md` todavía no refleja titularidad ni permisos, el propietario confirmó que las fotografías son suyas y autorizó incluir estas doce imágenes en la rama y PR del repositorio público `ggronda/carae_web`. Esa autorización cubre el código y los archivos de la PR; no autoriza desplegar ni publicar el sitio web. Se omitieron imágenes con personas y la fotografía de aparcamiento con matrículas visibles.

El copy se limita a hechos del briefing y a lo visible en el inventario: dos habitaciones y terrazas, jardín, piscina/solárium, billar, costa y espacios para encontrarse. No se especifican nombres de habitaciones, dirección, tarifas, disponibilidad ni servicios adicionales. Contacto es una composición informativa: no contiene formulario ni reserva funcional.

## Abrir y verificar

La navegación entre páginas y los assets usan rutas relativas y el prototipo no solicita recursos externos. El CLI Playwright bloquea su propia navegación a `file://`; por eso no se pudo comprobar la apertura directa con ese CLI. Se verificó el recorrido con un servidor estático temporal de Python, sin añadir dependencias:

```sh
python3 -m http.server 8765 --directory prototipos/completos/7132
```

Luego abrir `http://127.0.0.1:8765/`. El servidor es solo una alternativa de verificación del navegador: el sitio no usa APIs que lo requieran. No hay build ni red requerida por el sitio.

## Verificación completada · 22/12/2026

- Chromium y servidor local: las siete vistas (`index`, `concepto`, `villa`, `habitaciones`, `entorno`, `experiencias`, `contacto`) cargaron en 1440 × 1000 y 390 × 844. Se recorrió cada documento hasta el final para activar revelados; las imágenes con `src` cargaron y no hubo overflow horizontal.
- Las rutas HTML relativas devolvieron HTTP 200. No aparecieron solicitudes a hosts externos ni errores de consola durante el recorrido final.
- Interacciones: menú abre, mueve el foco al primer enlace, Escape lo cierra y devuelve el foco; galería abre y cierra por Escape; controles de habitaciones cambian `aria-pressed` y mantienen las dos estancias visibles; `prefers-reduced-motion` mantiene el contenido visible.
- Evidencia: capturas `*-escritorio.png` y `*-movil.png` de las siete vistas, más `recorrido.webm`, en `output/playwright/7132/`.
- Un segundo agente recorrió las siete vistas en Chromium y juzgó la experiencia de autor. No señaló defectos bloqueantes; observó como opciones de pulido la columna texto/foto en el cierre de `entorno.html` móvil y el motivo abstracto para el billar en `villa.html`.
- La referencia volvió a responder 403 y el CLI rechazó `file://`; quedan registradas ambas limitaciones de entorno. La autorización del propietario para incluir las doce fotografías en la rama/PR quedó confirmada en el workpad de Linear el 2026-12-22. El inventario general aún no se ha actualizado; esta autorización no permite desplegar o publicar el sitio.
- Revalidación final en Chromium con Playwright CLI 0.1.27 mediante servidor local el 2026-12-22: `/`, `concepto.html`, `villa.html`, `habitaciones.html`, `entorno.html`, `experiencias.html` y `contacto.html` cargaron; todos los enlaces HTML internos dieron HTTP 200; imágenes con `src` completaron con ancho natural mayor que cero; no se detectó desbordamiento horizontal en viewport de 390 px. En móvil, menú y galería abrieron y cerraron con Escape; `prefers-reduced-motion` mantuvo visibles los elementos revelados.
