# EXN-269 · Referencia, decisiones y verificación

**Consulta:** 21-12-2026 · Chromium / Playwright CLI 0.1.27.

## Fuentes

- Referencia pública: https://www.aman.com/ — vista inicial 1440 × 900 y 390 × 844. La entrada muestra cabecera compacta con menú y acción de reserva y un hero audiovisual; más abajo aparecen módulos editoriales para destinos y experiencias. El snapshot también expone carousel y enlaces a contenido. La consola del referente registró errores y avisos, no usados como criterio para la web local.
- Diagnóstico EXN-271: https://github.com/ggronda/carae_web/pull/29, `docs/auditoria-visual-fase2.md` en head `aeedfb9591e7bb3e91867cccccd776924ea1ae5f`. El archivo no estaba en el checkout EXN-269; se consultó su contenido en el head de la PR. Anota que la portada de Aman presenta navegación de destinos/experiencias/ofertas/residencias y que su familia DOM observada era Lyon Display Web. No se reutiliza tipografía de marca, código, contenido ni medios del sitio.
- Brief: `docs/brief-visual.md`, `docs/assets-inventory.md`, `prototipos/estudios/tipografia/README.md` y ensayos previos `prototipos/referencias/aman/` y `prototipos/secciones/habitaciones/`.

## Decisiones de Carae

- La imagen de piscina abre el sitio para anclar el lugar; jardín y arquitectura conducen a una lectura de capítulos. El tono se basa en los datos confirmados: villa familiar en Playa de los Alemanes, Atlanterra, Cádiz; costa atlántica, arquitectura, jardines, terrazas, piscina, solárium y billar en el briefing.
- Siete páginas conservan rutas claras y retorno. Habitaciones presenta dos estancias juntas, con terrazas/detalles y galería local. Experiencias explica que son ideas del briefing y no servicios confirmados. Contacto no inventa canales, dirección postal, reserva, disponibilidad ni envío.
- La composición usa la marca tipográfica «Villa Carae» como propuesta de prototipo, una serif de sistema y una sans de sistema. Aunque EXN-271 recomienda Source Serif 4 + Manrope con SIL OFL 1.1, no hay fuentes locales empaquetadas en el checkout; los fallbacks nativos evitan CDN y archivos de licencia no verificada.
- Las fotos son las disponibles en `assets/`; no constan permisos de publicación. Se evita la foto con personas y la del parking con matrículas. Textos alternativos y pies describen lo visible.

## Comprobaciones observadas

- `python3 -m http.server 8766 --bind 127.0.0.1` servido desde la raíz del repo. Playwright CLI con Chromium abrió cada HTML, escritorio 1440 × 900 y móvil 390 × 844. Se guardaron capturas individuales en `prototipos/completos/aman/evidencia/` y vídeo del recorrido en `recorrido.webm`.
- En el primer recorrido Villa apuntó a un nombre de foto no existente; se corrigió a `foto_fachada_lejana_importante.JPG`. Repetición observada: Chromium reportó 0 errores, las cuatro imágenes de Villa cargaron (naturalWidth 4032, 3840, 2000 y 924) y a 390 px `clientWidth === scrollWidth`.
- Menú: apertura con botón y estado expandido, Escape devuelve el foco; cada item tiene ruta local. Galería de habitación 01 cambió el alt y la foto de dormitorio a terraza tras click. El vídeo incluye menú, Escape, galería y desplazamiento por Villa.
- En capturas full-page realizadas sin recorrer previamente la página, los elementos con reveal quedaban fuera de vista y aparecían transparentes, porque IntersectionObserver no había recibido intersección. Se verificó el reveal al desplazarse por la portada; las capturas full-page finales se tomaron con `prefers-reduced-motion: reduce`, que muestra todo el contenido sin depender de un scroll programático. El recorrido normal revela las escenas al entrar en viewport.
- El Playwright CLI bloquea `file://`, así que repetí la apertura con Chromium for Testing 161.0.8219.4 instalado en el app-server. Chromium headless abrió las siete entradas `file:///.../<página>.html`; cada una expuso el título esperado. La portada produjo `evidencia/portada-file-directa.png` y cargó su foto local. El parser encontró cero href/src internos rotos y el recorrido HTTP local verificó interacciones.

## Abrir

Abre `prototipos/completos/aman/index.html` directamente en un navegador moderno. También se verificó con Chromium for Testing desde `file://`. Alternativa con servidor estático, desde la raíz del repo: `python3 -m http.server 8766 --bind 127.0.0.1`, luego `http://127.0.0.1:8766/prototipos/completos/aman/`.
