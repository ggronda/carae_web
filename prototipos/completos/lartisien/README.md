# Villa Carae — recorrido editorial

Entrada: abre `index.html` directamente en un navegador o sirve el repositorio con `python3 -m http.server 8765 --bind 127.0.0.1`. El sitio no depende de red: páginas, estilos, scripts, fuentes y fotos usan recursos locales.

## Recorrido

- `index.html`: piedra y ducha en una transición desde detalle hasta paisaje; presenta las seis escenas siguientes.
- `materia.html`: piedra y ducha como escalas próximas.
- `casa.html`: jardín, terraza, piscina, solárium y billar.
- `estancias.html`: dos habitaciones en la misma vista y sus dos terrazas; selección visual con botones y flechas.
- `horizonte.html`: costa y luz desde las terrazas de la villa.
- `ritual.html`: jardín y terraza como lugares de pausa y encuentro, sin inventar prestaciones.
- `contacto.html`: ubicación descrita a nivel de briefing y contacto informativo, sin formulario ni reserva.

El menú está presente en todas las páginas; `Escape` cierra y devuelve el foco. La secuencia de portada transforma el encuadre cercano con el scroll; las imágenes de capítulo se revelan al entrar en pantalla. El comparador mantiene ambas habitaciones visibles y cambia el énfasis con botones, flechas o táctil. `prefers-reduced-motion` deja una presentación estática y legible.

## Dirección y fuentes

La portada pública de Lartisien se revisó el 22-12-2026; `docs/auditoria-visual-fase2.md` registra la inspección previa del 21-12-2026. La portada actual presenta navegación editorial breve (`perspectives`, `ad personam`, `the collection`, `about`), una escena visual protagonista bajo “sensory landscapes” y una secuencia de historias antes del cierre. La auditoría también registra las familias tipográficas observadas en navegador: son datos de inspección y no recursos reutilizados. Carae traduce el contraste de escala y el ritmo de capítulos a una narrativa propia, con fotos locales y textos escritos para la casa.

Fanwood Text (Barry Schwartz) y Work Sans Project Authors se sirven desde `assets/fonts/` dentro de esta carpeta, sin solicitudes de red. Se incluyen sus avisos `OFL.txt`; ambas familias usan SIL Open Font License 1.1. Fuentes originales: [Fanwood Text en Google Fonts](https://github.com/google/fonts/tree/main/ofl/fanwoodtext) y [Work Sans en Google Fonts](https://github.com/google/fonts/tree/main/ofl/worksans). Fanwood Text aporta la voz editorial de títulos y Work Sans sostiene navegación y lectura pequeña. No se han incorporado fuentes observadas de Lartisien.

## Validación y capturas

La Playwright CLI bloquea `file://`, así que la apertura directa queda como no verificada en esta sesión. El recorrido completo se verificó con Chromium mediante el servidor local recomendado arriba. Las capturas de viewport están en `output/playwright/lartisien-{index,materia,casa,estancias,horizonte,ritual,contacto}-{desktop,mobile}.png`, con 1440 × 1000 y 390 × 844. Se comprobaron las siete rutas, sus H1 y todas las imágenes de cada vista, sin desbordamiento horizontal en ninguno de los dos anchos. Los controles del menú y de la galería se verifican con teclado; la secuencia de portada y los revelados respetan `prefers-reduced-motion`.

Las fotos se sirven desde `../../../assets/`, sin duplicar imágenes. El inventario del repo no registra titularidad ni permisos de publicación; hasta confirmar esos derechos, las fotos quedan para uso interno del prototipo y no deben distribuirse como sitio publicado. Las fuentes OFL sí se incluyen con sus licencias.
