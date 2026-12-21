# Finca Serena · interpretación Carae

Prototipo editorial independiente para contrastar dos ritmos de apertura: **A · Umbral**, con la imagen del paisaje dentro de un marco, y **B · Adentro**, con una fotografía de habitación a mayor escala. Los botones bajo “El primer encuadre” cambian la apertura; las secciones posteriores mantienen una secuencia alterna de imagen y relato y terminan en la ubicación.

## Referencia

- **URL:** [Finca Serena Mallorca](https://www.unicohotels.com/es/finca-serena-mallorca/)
- **Fecha de observación:** 21 de diciembre de 2026.
- **Disponibilidad:** respondió con HTTP 200 y abrió en Chromium. El snapshot DOM confirma una apertura audiovisual dentro del contenido, un control de sonido y bloques editoriales posteriores. El diálogo de consentimiento de cookies permaneció abierto y cubría parte del estado inicial; no se interactuó con él.
- **Comentario real del PPT (diap. 9, recogido en EXN-254):** “vídeo inicial que no ocupa toda la pantalla, frase destacada, alternancia de imagen y explicación, ubicación al cierre.” La diap. 5 y el documento 03 de Linear se citan como fuentes del encargo; su contenido no está adjunto al workspace.
- **Hallazgos observados:** hero audiovisual dentro de la página, frase superpuesta y botón de sonido; después, bloques editoriales que alternan fotografía y explicación, además de una sección de ubicación. El consentimiento limita la lectura del contenido que queda detrás de él. Como antecedente, una inspección anterior del mismo proyecto registró la pieza inicial a 1280 × 720 y 390 × 844: 1240 × 520 px en escritorio y 358 × 744 px en móvil, con recorte `cover` (ver `docs/research/EXN-236-audiovisual.md`).

## Decisiones propias

- Se conserva la idea de una apertura contenida para dar escala al paisaje y se contrapone a una vista de interior que llena más pantalla.
- La frase, la narrativa y los encuadres son propios de Carae. Se usan exclusivamente archivos ya presentes en `assets/`; no se incorporó material de Finca Serena.
- El prototipo usa fotos estáticas, sin autoplay ni audio. El cambio A/B se activa con botones nativos, funciona con teclado y actualiza su descripción accesible.
- El diseño se adapta a móvil con imágenes verticales, ritmo apilado y movimiento reducido cuando el sistema lo solicita.
- El inventario del repo no confirma derechos de publicación de los assets. Estas imágenes se usan aquí como recursos del prototipo local; su aprobación para publicación sigue pendiente.

## Abrir y capturas

Abre `index.html` directamente en un navegador moderno. No requiere servidor, paquetes ni compilación.

Las capturas propias de escritorio y móvil están en [`capturas/`](capturas/). Se renovaron con Chromium usando Playwright CLI el 21 de diciembre de 2026: escritorio a 1440 × 1000 y móvil a 390 × 844. Cada par muestra la misma variante para comparar responsive. Para generarlas se sirvió esta carpeta temporalmente desde localhost porque Playwright CLI bloquea `file://`; el prototipo no necesita servidor para abrirse.
