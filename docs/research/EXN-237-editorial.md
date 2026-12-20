# EXN-237 · Sesión editorial

**Fecha de observación:** 20 de diciembre de 2026 · **Navegador:** Playwright CLI / Chromium

**Viewports:** escritorio 1280 × 720 px; móvil 390 × 844 px (Lartisien se ajustó a 375 px de ancho).
**Capturas internas:** [`output/playwright/`](../../output/playwright/). Las capturas son evidencia de consulta, no assets para publicación.

## Observaciones por referencia

| Referencia | Resultado en escritorio y móvil | Observación visual | Límite de la observación |
| --- | --- | --- | --- |
| [Aman](https://www.aman.com/) | Abrió en ambos tamaños. | Cabecera muy contenida; en escritorio una imagen audiovisual grande y tarjetas narrativas posteriores. Titulares en Lyon Text/Display y etiquetas pequeñas en Whitney; en móvil el menú y la marca se reducen y la imagen se vuelve una secuencia vertical. | El aviso de cookies cubre parte de la portada en ambas capturas. No se usó como referencia de color/fotografía. |
| [The Row](https://www.therow.com/) | Abrió en ambos tamaños; contenido en español. | Logotipo tipográfico centrado y navegación de prendas distribuida en una sola línea en escritorio. La foto monocroma domina el primer pliegue. En móvil la navegación colapsa a iconos, la foto mantiene protagonismo vertical. Tipografía observada en interfaz: Basic Commercial. | Una capa de consentimiento ocupa el bajo de escritorio y el tercio inferior del móvil; no se atribuye esa capa al sistema editorial. |
| [Vincent Van Duysen](https://vincentvanduysen.com/) | El dominio respondió en ambos tamaños, pero el área visible quedó prácticamente blanca. | Solo se observó el nombre del estudio en una línea, con CustodiaPro-NormalWeb a 24 px; no apareció una composición que permitiese evaluar escala fotográfica o grid. | **Sin conclusión** sobre su lenguaje editorial a partir de esta visita; la captura blanca documenta la respuesta observada. |
| [7132](https://7132.com/en/) | Se mantuvo la verificación de Cloudflare en escritorio y móvil. | La pantalla de verificación fue el único contenido visible; no representa la dirección gráfica de 7132. | **Sin conclusión** sobre serif/sans, composición o fotografía del sitio. No se intentó eludir el control. |
| [Lartisien](https://www.lartisien.com/) | Abrió en ambos tamaños. | Navegación superior compacta, imagen de portada a sangre y rótulo editorial serif de 32 px (Statius) apoyado en el borde inferior. En móvil conserva una portada de imagen, título, etiqueta y controles laterales. | El aviso de cookies cubre el centro. La anchura móvil observada fue 375 px. |

Las notas describen solo lo que se pudo ver en esas visitas. No se infiere que los sitios inaccesibles usen un patrón concreto.

## Cinco hallazgos aplicables

1. **Imagen primero, pero con contexto.** Aman y Lartisien colocan fotografía/imagen dominante antes de una secuencia de historias; The Row deja que un retrato de moda llene el primer pliegue. Para Carae funciona abrir con paisaje propio y mantener una ubicación o frase corta que ancle la imagen. Se adapta el orden, no el encuadre ni la dirección artística de las referencias. Capturas: `aman-desktop.png`, `lartisien-mobile.png`, `the-row-desktop.png`.
2. **Contraste de voces, no competencia de tamaños.** Aman muestra rótulos sans muy pequeños junto a titulares serif; Lartisien combina el titular serif con navegación sans. Carae puede usar serif en frases de lugar y sans en navegación, metadatos y pies. La alternativa pareja —solo sans— gana nitidez funcional, pero pierde temperatura editorial; una serif para todo perjudicaría la lectura de detalles.
3. **La asimetría gana cuando tiene ancla.** En el ensayo A, la fotografía desplazada y el texto que entra sobre el papel crean profundidad; la alineación del rótulo y el ancho limitado del párrafo estabilizan esa tensión. El solape se comprime en móvil y se convierte en bloque, para que titular y acción no dependan del ancho de la foto.
4. **Ritmo por cambio de escala.** El ensayo B alterna un detalle vertical de la escalera con una vista horizontal del mar. Esa distancia entre escalas crea pausas sin añadir carruseles ni efectos. Conviene conservar pies breves como segunda capa de lectura.
5. **No convertir lo inaccesible en evidencia.** Vincent Van Duysen y 7132 no ofrecieron una página editorial evaluable en esta sesión. Se mantienen en el registro para completar la comparación más adelante, sin copiar ni inventar conclusiones.

## Dos composiciones originales

### A — Horizonte desplazado

```text
┌──────────────────────────────────────────┐
│ etiqueta                       01 / 02    │
│      ┌───────────────────────────────┐     │
│ frase│     piscina → línea de mar    │ nota│
│ serif└───────────────────────────────┘     │
│ pie de imagen / lugar                       │
└──────────────────────────────────────────┘
```

Imagen ancha propia, corrida a la derecha; titular y texto entran parcialmente en su margen inferior izquierdo. Funciona porque da prioridad al horizonte y usa la asimetría para relacionar casa y paisaje. En móvil, la imagen ocupa el ancho y la caja de texto se solapa solo un poco: el encabezado no tapa la escena.

### B — Detalle / distancia

```text
┌──────────────────────────────────────────┐
│ etiqueta                       02 / 02    │
│ titular serif │ escalera │               │
│ texto breve   │ vertical │ mar apaisado  │
│               └ pie     │ pie + nota     │
└──────────────────────────────────────────┘
```

Una escalera vertical ocupa la columna central; una vista horizontal aparece más abajo y a la derecha. Funciona como secuencia de observación, del detalle de materia al contexto. En móvil se mantienen dos escalas en columnas estrechas; el texto introductorio vuelve a ocupar el ancho para sostener la lectura.

**Tipografía de ensayo:** Georgia para titulares/copy breve y Arial para navegación, etiquetas y pies. Es una pareja disponible localmente que mantiene el contraste serif/sans sin sumar dependencias. Alternativa a probar: una sans única (Arial) con diferencias de peso, escala y espaciado; ofrece lectura más uniforme, aunque pierde el cambio de tono editorial.

**Alcance de publicación:** las dos composiciones usan fotografías ya presentes en `assets/` (`piscina_infiniti_importante_bonita.jpg`, `foto_escalera_bonita.jpg`, `vistas_de_dia_balcon.jpg`). El inventario indica que los derechos de publicación no constan; antes de publicar o reutilizar estos ensayos, confirmar titularidad y permisos. Las capturas de las referencias permanecen internas en `output/playwright/`.
