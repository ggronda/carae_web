# Hôtel Particulier Montmartre · interpretación Carae

## Referencia

- URL observada: https://www.hotelparticulier.com/
- Fecha: 20 de diciembre de 2026.
- Viewports revisados: escritorio 1440 × 900 y móvil 390 × 844.
- Comentario del PPT, diap. 9: «primer vídeo a pantalla completa con menú mínimo; superficie que ocupa el viewport como telón, zoom lento de fotos, palabras aisladas sobre fondo y claridad de selección de habitación/extras». El documento 03 de Linear repite vídeo a pantalla completa, menú mínimo, capas tipo telón, zoom suave, palabras aisladas, reserva y selección.
- Hallazgos observados: una cabecera muy reducida abre el recorrido visual; la página alterna áreas fotográficas amplias con fragmentos de texto breves; “Suites” presenta varias estancias con nombres y categorías. En móvil se conserva la navegación corta y el contenido pasa a una lectura vertical. Se consultó el sitio actual, que puede haber cambiado desde el PPT.

## Decisiones propias

- La imagen de apertura es una fotografía local de Carae a pantalla completa, con movimiento lento solo para quien no ha pedido movimiento reducido. No se usa vídeo ni material del referente.
- La variante **A · Capas** sitúa coordenadas y numeración sobre la imagen y acerca ligeramente la foto. **B · Esencial** retira esos detalles y simplifica el encuadre; ambas se cambian desde el bloque “Composición”.
- Dos habitaciones se comparan en una misma sección. Su selector solo marca una preferencia visual y comunica que no consulta disponibilidad.
- Se usaron fotografías de `assets/` incluidas en el repositorio. El inventario local no acredita todavía sus derechos; confirmar la autorización antes de publicar material con esas fotos fuera del contexto de prototipo.

## Abrir y capturas

Desde la raíz del repositorio, iniciar un servidor estático temporal:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4173/prototipos/referencias/hotel-particulier/` y detener el servidor con `Ctrl+C`. También se puede abrir `index.html` directamente en un navegador.

Capturas propias en `capturas/`: escritorio con capas, escritorio esencial y móvil. Las capturas internas de la página de referencia se guardan fuera del cambio versionado en `output/playwright/`.
