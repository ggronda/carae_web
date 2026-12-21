# Nolan Omura — lectura propia para Carae

## Referencia y comentario de origen

- URL observada: <https://www.nolanomura.com/>
- Fecha de observación: 21 de diciembre de 2026.
- Fuente de briefing: diapositivas 5 y 9 del PPT Estudio Amania, sintetizadas en el documento 03 de Linear. Para Nolan Omura, ese documento dice: «estudio de parallax y scroll sereno; comprobar que la web actual evidencia el efecto descrito».
- Identidad visible en la web: Nolan Omura, fotógrafo y videógrafo de Oahu, Hawái. La identidad encaja con la referencia fotográfica indicada; no se atribuye al sitio un encargo de alojamiento.

## Hallazgos observados

La web abrió en Chromium durante la revisión. El título identifica a un fotógrafo y videógrafo. La página actual se organiza en secciones verticales con navegación numerada y contenido de inicio, About, Clients, Shop, Gallery y contacto. La navegación invita a recorrer la página; la captura DOM no permite por sí sola confirmar un efecto de parallax concreto. Se observó una portada fotográfica y una jerarquía tipográfica grande y sencilla. No se descargaron ni incorporaron recursos de la referencia.

## Decisión propia

Se interpreta la calma como lectura editorial con texto breve, espacios amplios y una secuencia entre villa y paisaje. La variante A desplaza suavemente tres planos hechos con fotografías propias de Carae, con el movimiento limitado a 18 px. La variante B mantiene el mismo contenido e imágenes fijas. El control permite comparar ambas sin cambiar de página. `prefers-reduced-motion` elimina el desplazamiento y el scroll suave; la información también se entiende sin movimiento.

Las imágenes enlazan a `assets/` del repositorio. Su titularidad y permisos no constan en el inventario; este prototipo no acredita esos derechos para publicación.

## Abrir y capturas

Abre `index.html` directamente en un navegador moderno; no requiere servidor, build ni dependencias. Cambia entre «A · Capas suaves» y «B · Imagen fija» con mouse, toque o teclado. Las capturas propias de esta implementación están en `capturas/` (escritorio, móvil y variante estática). No se conservan capturas de la web de referencia en esta entrega.
