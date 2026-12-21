# Villa Carae · una casa entre jardín y mar

## Dirección y observaciones

- Referencia pública observada: <https://www.hotelparticulier.com/> · 21-12-2026 · Chromium, escritorio 1280 × 720 y revisión del recorrido móvil 390 × 844. La portada actual abre con una navegación compacta y una imagen envolvente; después alterna introducción editorial, suites, restaurante, bar y eventos/ubicación. El menú diferencia el alojamiento, comida, eventos y cómo llegar; la reserva queda como acción aparte. La inspección anterior del repo registró el H1 en FAIRE-Script a 45 px y la sección de suites; son medidas de ese sitio, no recursos reutilizados.
- Principios que se reinterpretan: umbral oscuro, foto a escala de escena, jerarquía serif/sans y cambios de ritmo entre imagen y texto. Villa Carae usa siete vistas HTML y una secuencia propia de luz, agua, jardín y habitaciones; no replica marca, copy, estructura de reservas, fotografías ni código del hotel. “Menú” abre un índice de lectura; el contacto no envía datos ni declara disponibilidad.
- Efectos desarrollados: telón inicial por capas y entrada tipográfica; acercamiento y desplazamiento discreto de imágenes con scroll; revelado al entrar en escena; navegación lateral con foco/retorno y Escape; selector visual de habitación sin consulta comercial; galería ampliada con flechas de teclado. Todo queda desactivado o reducido con `prefers-reduced-motion`.

## Tipografía y materiales

- Libre Caslon Text (titulares) y DM Sans (navegación/cuerpo), ambas SIL Open Font License 1.1. Los TTF y sus licencias están en `fonts/`; origen: Google Fonts, <https://fonts.google.com/specimen/Libre+Caslon+Text> y <https://fonts.google.com/specimen/DM+Sans>. Se usan variantes regulares y cursiva de Libre Caslon; no hay solicitudes a CDN en la experiencia.
- Fotografías locales seleccionadas del inventario del repo: piscina (`foto_piscina.jpg`), escalera (`foto_escalera_bonita.jpg`), ducha (`foto_ducha_habitacion.jpg`), interior común junto a piscina (`zona_comun_piscina_2.jpg`), habitaciones (`foto_interior_habitacion*.jpg`), jardines (`jardin_*`) y costa (`vistas_mirador_arenero.jpg`). Se enlazan con rutas relativas a `assets/` de este mismo repo, sin duplicar los archivos de imagen.
- `docs/assets-inventory.md` no registra titularidad ni permiso de publicación de estas fotos. Se conservan solo para el prototipo del workspace; confirmar autorización antes de distribuir o publicar el material. No se usó la foto con personas ni la del parking.

## Recorrido y apertura

- Entrada: `index.html`. Páginas: `casa.html`, `villa.html`, `estancias.html`, `entorno.html`, `experiencias.html` y `contacto.html`. Navegación y retorno usan rutas relativas dentro de la carpeta.
- No necesita backend ni paquetes. Chromium abrió directamente los siete HTML mediante `file://` y devolvió el título correcto de cada página; se guardó además `index-file-local.png`, con la imagen local y la tipografía renderizadas. Para el recorrido interactivo con Playwright CLI se usó un servidor temporal porque la CLI rechaza explícitamente `file://`: `python3 -m http.server 4174 --bind 127.0.0.1`, luego `http://127.0.0.1:4174/prototipos/completos/hotel-particulier/`. Detener con Ctrl+C. La limitación corresponde al navegador de validación.
- Evidencia Chromium creada en el workspace: capturas de página completa por vista en `output/playwright/*-desktop.png` (1440 × 900) y `*-mobile.png` (390 × 844); `recorrido.webm` muestra apertura del menú, paso a villa y habitaciones, galería ampliada y selector visual. Se revisó cada ruta directamente y en servidor local; Chromium mostró todas las páginas desde `file://`, y Playwright CLI cubrió la interacción desde HTTP local.
- El prototipo no contiene dirección física, correo, teléfono, calendario ni formulario porque no están verificados en el briefing del workspace. La pantalla de contacto indica que se use el canal que la propiedad haya compartido.
