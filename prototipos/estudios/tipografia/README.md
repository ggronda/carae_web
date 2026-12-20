# Estudio tipográfico

Comparador estático responsive con nueve familias de catálogo y seis combinaciones en contexto. Abre `index.html` en un navegador con conexión para cargar las familias alojadas en Google Fonts; la ilustración común `carae-landscape.svg` está dibujada en este workspace para el estudio.

## Navegación

- **Parejas**: seis combinaciones; cada muestra repite composición, imagen y copy.
- **Familias**: muestras individuales de cinco serif y cuatro sans.
- **Licencias**: licencia de catálogo, origen y referencia comercial de Canela.

Las fichas individuales con decisiones, notas y capturas propias de cada variante están en `variantes/01-cormorant-manrope/` hasta `variantes/06-canela-manrope/`.

## Capturas

La vista completa se guardó en `output/playwright/` para 1440 × 1000 px (escritorio) y 390 × 844 px (móvil). Las capturas recortadas de cada pareja y viewport se guardaron dentro de su carpeta de variante.

## Licencias y procedencia

Las familias disponibles se piden a Google Fonts, que distribuye fuentes con metadatos de licencia por familia. La API y sus metadatos de catálogo enlazan a los proyectos y licencias; cada familia listada para este estudio indica SIL Open Font License 1.1:

- [Cormorant](https://github.com/google/fonts/blob/main/ofl/cormorant/METADATA.pb) y [Cormorant Garamond](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/METADATA.pb) — proyecto Cormorant.
- [Libre Caslon Text](https://github.com/google/fonts/blob/main/ofl/librecaslontext/METADATA.pb).
- [Fanwood Text](https://github.com/google/fonts/blob/main/ofl/fanwoodtext/METADATA.pb).
- [Source Serif 4](https://github.com/google/fonts/blob/main/ofl/sourceserif4/METADATA.pb) — Adobe Fonts.
- [Manrope](https://github.com/google/fonts/blob/main/ofl/manrope/METADATA.pb), [Inter](https://github.com/google/fonts/blob/main/ofl/inter/METADATA.pb), [DM Sans](https://github.com/google/fonts/blob/main/ofl/dmsans/METADATA.pb) y [Work Sans](https://github.com/google/fonts/blob/main/ofl/worksans/METADATA.pb).
- [Canela](https://commercialtype.com/catalog/canela) — catálogo de Commercial Type, licencia comercial con precio publicado. Se presenta como referencia y no se carga; la miniatura emplea Cormorant con una etiqueta explícita para evitar atribuir el diseño a Canela.

La licencia web disponible en Google Fonts permite esta prueba y un uso web sujeto al texto de SIL OFL 1.1. Si una familia se adopta en producción, conservar el aviso OFL y comprobar los términos de la versión elegida en el catálogo en ese momento.
