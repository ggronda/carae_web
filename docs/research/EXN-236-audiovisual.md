# EXN-236 · Sesión audiovisual

**Consulta:** 20 de diciembre de 2026 · Chromium mediante Playwright CLI 0.1.27

**Propósito:** comparar patrones de apertura y transición para informar un ensayo gráfico de Villa Carae. Las capturas son de consulta interna; no se incorporan medios de las referencias al prototipo.

## Observación en navegador

| Referencia y URL | Escritorio | Móvil | Evidencia observada |
| --- | --- | --- | --- |
| [Casa Angelina](https://www.casangelina.com/) | 1280 × 720 | 390 × 844 | Vídeo de fondo a viewport completa, `object-fit: cover`, reproducción automática silenciada. Rótulos blancos sobre el plano y una invitación a iniciar el recorrido. En móvil el vídeo continúa en vertical y el recorte cambia; el acceso principal queda reducido. El primer bloque editorial aparece después del hero, seguido por imagen y texto. |
| [Finca Serena](https://www.unicohotels.com/es/finca-serena-mallorca/) | 1280 × 720 | 390 × 844 | Vídeo dentro de una caja amplia con margen de página, control de sonido superpuesto y lema breve centrado. En escritorio el bloque medía 1240 × 520 px con 20 px de margen lateral; en móvil medía 358 × 744 px con 16 px de margen, mismo `object-fit: cover`. El paso siguiente separa el vídeo del texto de calma y beneficios. |

### Capturas

- Casa Angelina: [escritorio](../../output/playwright/casa-angelina-desktop-hero.png) · [otra captura del plano inicial](../../output/playwright/casa-angelina-desktop-inicial.png) · [móvil](../../output/playwright/casa-angelina-mobile-hero.png)
- Finca Serena: [escritorio](../../output/playwright/finca-serena-desktop-hero.png) · [móvil](../../output/playwright/finca-serena-mobile-hero.png)
- Ensayo Carae: [escritorio](../../output/playwright/carae-audiovisual-desktop.png) · [móvil](../../output/playwright/carae-audiovisual-mobile.png)

Las capturas de referencia muestran el estado inicial de la navegación. Casa Angelina incluye capas de cookies/asistente; Finca Serena escritorio también conserva el diálogo de consentimiento. En ambas se verificaron por separado dimensiones, elemento de vídeo y recorte mediante DOM. Finca Serena móvil quedó libre del diálogo tras rechazar cookies. Estas capas limitan lo que se puede inferir sobre otros controles visibles en la captura.

## Hallazgos e interpretación

1. **Inmersión continua (observado en Casa Angelina):** el vídeo ocupa el campo entero y sostiene texto de alto contraste. **Hipótesis para Carae:** reservar el movimiento a una única toma lenta y garantizar un estado fijo equivalente.
2. **Imagen enmarcada (observado en Finca Serena):** el margen de página hace visible la caja audiovisual y el control sonoro. **Hipótesis para Carae:** tratar ese margen como umbral físico entre la navegación y el paisaje.
3. **La escala cambia tras el hero (observado en ambas):** siguen textos más breves y planos de detalle o secciones editoriales, separados de la imagen inicial. **Hipótesis para Carae:** una fotografía solapada con el fondo claro puede bajar el ritmo antes de introducir contenido.
4. **El audio tiene control visible (observado en Finca Serena):** existe un botón para activar/desactivar sonido y el vídeo se observó en autoplay silenciado. **Hipótesis para Carae:** si se ensaya vídeo, mantener el inicio silenciado, el control accesible y una alternativa con movimiento reducido.

## Boceto propio

`audiovisual.html` compara la apertura a sangre con una transición contenida: utiliza exclusivamente fotografías locales ya presentes en `assets/` (`fachada_foto_frontal.jpg` y `foto_piscina.jpg`). La composición propone título tipográfico estable sobre una imagen fija, un plano de piscina que invade parcialmente el bloque siguiente y cuatro notas comparativas. No implementa autoplay de vídeo: el inventario no registra derechos confirmados ni metadatos de los dos clips locales.

El boceto es una combinación exploratoria, no una recomendación final. Los recortes, proporciones y jerarquía son decisiones de diseño propias, no reproducciones de las referencias.
