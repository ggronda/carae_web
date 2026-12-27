# Villa Carae · propuesta B

## Dirección

**Tesis.** La visita se cuenta como un cambio de escala: fachada, agua, habitación y costa aparecen en secuencia, como planos largos de una película sin banda sonora.

**Mundo propio.** Azul de marea `#0069A6`, tinta atlántica `#061D2A`, papel salino `#F1F1E9` y luz de tarde `#F1AD32`. La tipografía local Inter lleva los titulares de gran tamaño; Work Sans lleva lectura y controles. La composición alterna planos a sangre, tipografía desplazada y parejas editoriales de imágenes; no usa tarjetas como estructura general.

**Recorrido.** Un menú de pantalla completa abre capítulos enlazados dentro de una página narrativa. Los cambios de plano y los revelados por telón acompañan el desplazamiento; se eliminan con `prefers-reduced-motion`. La reserva está disponible desde la portada, el menú y el cierre. El formulario solo genera un resumen y una confirmación demo.

## Contenido verificado y límites

- El briefing describe Villa Carae como villa familiar de hospitalidad boutique en Playa de los Alemanes, Atlanterra, Cádiz, con piscina, terrazas, jardín y dos tipologías de habitación, cada una con su terraza.
- Se describen como posibilidades del entorno, no como servicios de la villa, el Parque Natural del Estrecho y el Conjunto Arqueológico de Baelo Claudia en Bolonia. Antes de visitar, la página remite a la información oficial para comprobar condiciones y horarios.
- No se conocen nombres de habitaciones, capacidad, precios, disponibilidad, canal de contacto directo ni qué experiencias ofrece la villa. No se simulan.
- No se usa vídeo ni música. Los MP4 del inventario no tienen derechos documentados ni inspección de contenido disponible.

## Procedencia y licencias

### Fotografías

Copias de archivos locales del repo, usadas solo en este prototipo. El inventario común (`docs/assets-inventory.md`, consultado el 2026-12-27) no acredita titularidad ni permiso de publicación; confirmar esos derechos antes de publicar o usar comercialmente.

| Archivo | Origen | Uso en la página |
| --- | --- | --- |
| `media/house-front.jpg` | `assets/fachada_foto_frontal.jpg` | Portada; fachada y jardín de Villa Carae. |
| `media/pool.jpg` | `assets/foto_piscina.jpg` | Piscina y horizonte de la villa. |
| `media/room-one.jpg` | `assets/foto_interior_habitacion.jpg` | Vista del interior de una habitación. |
| `media/room-two.jpg` | `assets/foto_interior_habitacion_con_vistas_a_exterior.jpg` | Interior, terraza y mar. |
| `media/garden-dusk.jpg` | `assets/jardin_suculentas_atardecer.jpg` | Jardín de la villa al atardecer. |
| `media/sea-from-terrace.jpg` | `assets/vistas_de_dia_balcon.jpg` | Vista al mar desde el balcón. |

No se han incorporado fotografías externas.

### Tipografías

- `fonts/Inter-*.ttf`, Inter Project Authors; SIL Open Font License 1.1 en `fonts/OFL-Inter.txt`. Originales en `prototypes/archive/completos/nolan-omura/fonts/`.
- `fonts/WorkSans-Variable.ttf`, Work Sans Project Authors; SIL Open Font License 1.1 en `fonts/OFL-Work-Sans.txt`. Original en `prototypes/archive/completos/casa-cuenca/fonts/`.

### Fuentes consultadas para el entorno

- Junta de Andalucía, [Parque Natural del Estrecho](https://www.juntadeandalucia.es/medioambiente/portal/areas-tematicas/espacios-protegidos/legislacion-autonomica-nacional/parques-naturales/parque-natural-del-estrecho), consultado el 2026-12-27.
- Museos de Andalucía, [Conjunto Arqueológico de Baelo Claudia](https://www.museosdeandalucia.es/web/conjuntoarqueologicobaeloclaudia/informacion-general), consultado el 2026-12-27.

Estas fuentes respaldan solo los enlaces y descripciones generales del entorno; no se usan sus imágenes ni textos extensos.

## Abrir localmente

Desde la raíz del repo, ejecuta `python3 -m http.server 8000 --directory prototypes/final-b` y visita `http://127.0.0.1:8000/`. Es un servidor temporal para revisión local.
