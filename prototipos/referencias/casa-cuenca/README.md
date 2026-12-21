# Casa Cuenca — interpretación Carae

## Referencia consultada

- URL: https://casacuenca.mx/
- Fecha de consulta: 21 de diciembre de 2026.
- Verificación: la URL respondió HTTP 200 y cargó en Chromium con el título “Casa Cuenca”. La página observada combina una entrada de bienvenida con una jerarquía editorial para habitaciones y otros espacios del hotel.
- Fuente de comentario: Linear, documento [03 · Benchmark de referencias y decisiones de interacción](https://linear.app/exnaturalist/document/03-benchmark-de-referencias-y-decisiones-de-interaccion-1e2a3fb88f14), apartado Casa Cuenca (diapositivas 5 y 9): “hero/bienvenida, atmósfera suave, ilustraciones/planos, geometrias simples+orgánicas. Verificar si es la referencia correcta antes de adoptarla.”
- El PPT original no estaba adjunto al issue ni apareció en la búsqueda accesible de Drive. La cita anterior es la nota que sí está disponible en el documento 03; no se atribuyen al PPT otros detalles.

## Hallazgos y decisiones

- La referencia está correctamente identificada por URL. Se observa una bienvenida de hotel seguida por bloques editoriales y fotografías; el comentario del documento propone estudiar geometría e ilustración como recurso de atmósfera.
- La variante **01 · Gestos** añade a una fotografía de Carae líneas y formas abstractas para evocar luz y horizonte. Es una composición gráfica, no representa la parcela ni funciona como plano real.
- La variante **02 · Fotografía** retira esos gestos y da más presencia a la fotografía. Ambas opciones se pueden alternar con controles de radio accesibles.
- El contenido y las fotografías remiten a Carae e Ibiza. No se reutiliza texto, código ni material visual de Casa Cuenca. El movimiento se limita a transiciones breves, con preferencia reducida respetada.
- Se usaron imágenes que ya existen en `assets/`. El inventario del repo no confirma sus derechos de publicación; esta muestra local no acredita permisos.
- Comprobación local con Playwright CLI 0.1.27 y Chromium: la página abre desde la raíz estática del repo; ambas imágenes cargan; el selector cambia a `fotografia`; a 390 × 844 px no hay desbordamiento horizontal ni errores de consola.

## Abrir y capturas

Abre `index.html` directamente en un navegador moderno; no requiere servidor ni dependencias. En la carpeta `capturas/` están las capturas del prototipo a 1440 × 1000 y 390 × 844. El selector bajo el título cambia entre las dos composiciones.
