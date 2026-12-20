# EXN-238 · Patrones de scroll y espacio

**Fecha de visita:** 2026-12-20 · **Navegador:** Playwright CLI + Chromium · **Viewports:** escritorio 1440 × 900; móvil 390 × 844.
Las capturas son de consulta interna. Se conservaron en `output/playwright/`; no se reutilizaron imágenes ni código de las webs.

## Identidad de las referencias

- Hôtel Particulier: [hotelparticulier.com](https://www.hotelparticulier.com/), título observado «Hôtel Particulier Montmartre».
- Axel Vervoordt: [axel-vervoordt.com](https://www.axel-vervoordt.com/), título observado «Axel Vervoordt».
- Nolan Omura: [nolanomura.com](https://www.nolanomura.com/), título observado «Photographer and Videographer | Nolan Omura». La página enlaza su perfil social y contiene secciones ABOUT, CLIENTS, SHOP y GALLERY; la fuente es la web personal del fotógrafo, no un portfolio homónimo de terceros.

## Cinco ejemplos observados y lectura para Carae

### 1 · Hôtel Particulier — cubierta editorial

- **Secuencia observada:** 1440 × 900 muestra una fotografía de mesa a sangre, el logotipo centrado y un aviso promocional grande inclinado en rojo; a 390 × 844 el mismo aviso se vuelve casi vertical y ocupa la mayor parte del primer plano. La capa de cookies también queda encima en ambos tamaños.
- **Capturas:** [escritorio](../../output/playwright/hotel-particulier-desktop-1440x900.png) → [móvil](../../output/playwright/hotel-particulier-mobile-390x844.png) → [estado tras scroll](../../output/playwright/hotel-particulier-scroll-1440x900.png).
- **Observación:** la fotografía del espacio y el bloque editorial compiten intencionadamente por el primer plano; el aviso de cookies introduce ruido en esta visita y tapa parte de la composición.
- **Hipótesis / aplicación:** Carae puede usar una tarjeta opaca como telón corto sobre una imagen propia y retirarla una sola vez al entrar en vista. Evitaría una promoción fija que oculte la arquitectura.

### 2 · Hôtel Particulier — recorrido por suites

- **Secuencia observada:** el inicio conduce a una sección «Suites» con una hilera numerada de cinco nombres y tipos de habitación; después aparecen bloques de restaurante, bar y otras imágenes con cambios de contenido.
- **Capturas:** usar [inicio de escritorio](../../output/playwright/hotel-particulier-desktop-1440x900.png) y [vista móvil](../../output/playwright/hotel-particulier-mobile-390x844.png) como referencia del cambio de escala y composición; la lista de suites también quedó registrada en el snapshot de Playwright de la visita.
- **Observación:** los nombres y números organizan el recorrido como colección; los bloques editoriales separan cada ambiente.
- **Hipótesis / aplicación:** una secuencia Carae podría numerar estancias sin convertirla en carrusel obligatorio: cada imagen seguiría siendo parte de una página desplazable.

### 3 · Axel Vervoordt — díptico tonal de entrada

- **Secuencia observada:** cabecera ligera con marca y controles; debajo, dos campos amplios, claro «Gallery» y oscuro «Antiquaire», con fotos asomando en la siguiente franja. El snapshot también expone navegación extensa y enlaces de categorías.
- **Capturas:** [escritorio](../../output/playwright/axel-vervoordt-desktop-1440x900.png) → [móvil](../../output/playwright/axel-vervoordt-mobile-390x844.png).
- **Observación:** el contraste de superficies divide el sitio en dos ámbitos antes de presentar detalles. En esta visita el primer viewport móvil conserva la división, con menor contenido visible.
- **Hipótesis / aplicación:** para Carae, un campo piedra / campo mar podría separar interior y paisaje antes de que las imágenes aparezcan. No inferí un efecto de parallax: en las capturas guardadas no se aprecia desplazamiento relativo verificable.

### 4 · Nolan Omura — portada inmersiva y anclas de capítulo

- **Secuencia observada:** portada de imagen submarina a pantalla completa, firma/nombre centrados y siete puntos de navegación vertical; el snapshot identifica enlaces por número y capítulos ABOUT, CLIENTS, SHOP, GALLERY y contacto. En móvil la imagen ocupa igualmente el primer plano.
- **Capturas:** [escritorio](../../output/playwright/nolan-omura-desktop-1440x900.png) → [móvil](../../output/playwright/nolan-omura-mobile-390x844.png) → [móvil tras scroll](../../output/playwright/nolan-omura-mobile-scroll-390x844.png).
- **Observación:** imagen, nombre y navegación puntual forman una jerarquía clara. La navegación por puntos ofrece saltos a capítulos y la página conserva scroll natural.
- **Hipótesis / aplicación:** un índice breve podría orientar un paseo por «casa / estancia / horizonte» sin cambiar el desplazamiento nativo.

### 5 · Nolan Omura — detalle ampliable

- **Observación:** en ABOUT, el árbol accesible muestra una imagen titulada «Nolan Omura» y un botón «Zoom in». La página incluye además una sección GALLERY. La captura inicial no prueba por sí sola el estado ampliado; no se registró una secuencia antes/después del zoom.
- **Capturas:** [portada escritorio](../../output/playwright/nolan-omura-desktop-1440x900.png) y [móvil](../../output/playwright/nolan-omura-mobile-390x844.png); el estado/controles de ABOUT quedaron en el snapshot.
- **Hipótesis / aplicación:** un zoom pequeño y reversible sirve para leer una textura de piedra o vegetación, activado por hover/foco y sin esconder contenido necesario.

## Ensayo Carae

`ensayo-scroll.html` compara tres gestos con fotos locales del inventario: (1) paños tipo telón que descubren la fachada y revelan el título, (2) deriva vertical limitada de una vista, (3) zoom corto al pasar o enfocar un detalle de baño. Los dos primeros entran con `IntersectionObserver` y un listener pasivo de scroll con `requestAnimationFrame`; el zoom es CSS. Se respeta `prefers-reduced-motion`; el movimiento del paisaje se limita a ±28 px en escritorio y ±14 px en móvil. Es un ensayo visual, no una dirección elegida.

## Límites de la visita

- Las páginas abrieron en Chromium en ambos tamaños. Hôtel Particulier presentó un aviso promocional de Nochevieja y banner de cookies que cubrían parte del primer plano. En Nolan Omura se observaron errores/avisos de consola propios de widgets externos; no impidieron capturar la portada.
- El CLI bloqueó abrir el ensayo local mediante `file://`. No se inició un servidor temporal porque el alcance pide mantener el laboratorio estático sin infraestructura añadida; la página se revisó por código y el diff.
- No se verificaron los estados interactivos de hover/zoom de Nolan ni animaciones por scroll de las dos primeras webs mediante una secuencia de vídeo; por eso esas lecturas están marcadas como hipótesis cuando corresponde.
- Las capturas son evidencia de composición y estados visibles en la fecha indicada, no una auditoría de accesibilidad ni de código fuente.
