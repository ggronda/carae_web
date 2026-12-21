# Villa Carae · recorrido editorial inspirado en Axel Vervoordt

## Dirección y observaciones

Referencia observada el 21 de diciembre de 2026: [axel-vervoordt.com](https://www.axel-vervoordt.com/), Chromium, viewport inicial 1280 × 800 CSS px. Se observó el inicio y se abrió su menú principal. El sitio externo informó un error de consola durante la observación.

La portada observada concentra el nombre arriba a la izquierda, una acción de menú arriba a la derecha y una composición muy abierta, con categorías distribuidas en campos amplios. Al desplegar el menú aparecen áreas temáticas con listas de recorridos. La página inicial organiza su contenido en grandes escenas enlazadas; el texto funcional queda subordinado a la imagen. Se toma esa relación entre escala, recorrido y pausa, no su código, textos, marca ni imágenes. El sitio Carae utiliza capítulos consecutivos, numeración discreta, asimetrías y un menú editorial único; mantiene sus propias fotografías y textos.

Tipografía observada: sistema sobrio sans-serif de lectura y señalética pequeña, combinado aquí con serif editorial para los titulares. No se hallaron archivos de fuentes en el workspace. Se emplean Georgia y Arial/Helvetica del sistema como equivalentes locales, sin descarga ni dependencia de red. El estudio tipográfico del repo documenta Fanwood Text + Work Sans bajo SIL OFL 1.1, pero sus archivos de fuente no están presentes para este sitio.

## Guion de páginas

- `index.html`: portada como secuencia casa, materia y horizonte.
- `concepto.html`: relación entre intimidad, arquitectura y paisaje.
- `villa.html`: fachada, terraza/piscina, jardín, escalera y mención descriptiva del billar.
- `habitaciones.html`: dos habitaciones en la misma vista, ambas relacionadas con terraza/paisaje; galería táctil y de teclado con baño y terraza.
- `entorno.html`: costa y jardín observados desde casa; no afirma acceso o distancia a la playa.
- `encuentros.html`: atmósferas y espacios compartidos; sin anunciar actividades o servicios.
- `contacto.html`: vista informativa demostrativa, sin formulario, disponibilidad, dirección o envío.

## Recursos y permisos

Se referencian fotografías ya presentes en `assets/`: fachada, escalera, jardín, piscina, habitación, baño, terraza y costa. `docs/assets-inventory.md` no registra titularidad ni permiso de publicación de esos archivos. Su uso queda en este prototipo local; confirmar derechos antes de distribuir o publicar el sitio. No se añadieron medios externos ni fuentes descargadas.

## Movimiento e interacción

1. El menú a pantalla completa se abre/cierra con botón, foco, Escape y navegación relativa.
2. Las escenas de portada se desplazan a distinta profundidad al hacer scroll.
3. Las secciones aparecen al entrar en viewport; el enlace interno usa una cortina breve.
4. La galería de habitaciones avanza con flechas en pantalla, teclado ←/→ o gesto horizontal.

Todo el movimiento se desactiva o simplifica con `prefers-reduced-motion`. La navegación no requiere servidor: abrir `index.html` directamente en Chromium o en otro navegador moderno. Las rutas y fotos son relativas al archivo HTML.

## Evidencia

Chromium/Playwright CLI 0.1.27 recorrió todas las páginas desde `http://127.0.0.1:4173/prototipos/completos/axel-vervoordt/`. Se usó un servidor estático temporal porque Playwright CLI rechazó la URL `file://` por su propia política (`Access to "file:" protocol is blocked`); no es un requisito de ejecución del sitio. No se observa dependencia de red, servidor, API ni CDN en los HTML, CSS o JS. Para abrir a mano, basta con abrir `index.html` en un navegador moderno.

En 1440 × 1000 px y 390 × 844 px se recorrieron las siete páginas y se comprobaron todas sus imágenes cargadas, sin errores de página/consola ni desbordamiento horizontal. Los enlaces locales de navegación comprobaron HTTP 200. Se abrieron el menú, se navegó a Villa y se cerró con Escape. La galería cambió con flechas de teclado, botón y gesto horizontal; `prefers-reduced-motion` mostró el contenido sin revelado animado. Las capturas son de página completa, posteriores al recorrido para activar las escenas de scroll:

- Escritorio: `axel-index-desktop.png`, `axel-concepto-desktop.png`, `axel-villa-desktop.png`, `axel-habitaciones-desktop.png`, `axel-entorno-desktop.png`, `axel-encuentros-desktop.png`, `axel-contacto-desktop.png`.
- Móvil: `axel-index-mobile.png`, `axel-concepto-mobile.png`, `axel-villa-mobile.png`, `axel-habitaciones-mobile.png`, `axel-entorno-mobile.png`, `axel-encuentros-mobile.png`, `axel-contacto-mobile.png`.
- Vídeo del menú, navegación y galería: `axel-recorrido.webm`.

Estos artefactos de evidencia se conservan en `output/playwright/` en el workspace local y no se adjuntan a la PR pública: el inventario no acredita permisos de publicación para las fotografías incluidas en las capturas y el vídeo. No se publica una captura del sitio de referencia.

La revisión de segundo agente navegó la web y juzgó la experiencia; pidió corregir el retorno del pie de portada y una atribución de vista no acreditada en la primera habitación. Ambos detalles se corrigieron y se actualizaron sus capturas. La referencia fue accesible por HTTPS en la observación inicial; Playwright informó un error de consola del sitio externo, fuera del control de Carae.
