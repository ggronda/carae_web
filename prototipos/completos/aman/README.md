# Villa Carae — recorrido editorial inspirado en principios de Aman

Web autónoma de siete páginas. Abrir `index.html` directamente en un navegador moderno o, desde la raíz del repo, servir con `python3 -m http.server 8766 --bind 127.0.0.1` y entrar en `http://127.0.0.1:8766/prototipos/completos/aman/`.

## Recorrido

`index.html` → portada; `concepto.html` → idea y lugar; `villa.html` → jardines, terraza, piscina, solárium e interior/billar; `habitaciones.html` → dos estancias juntas, terrazas y detalles navegables; `entorno.html` → costa y ubicación conocida; `experiencias.html` → ideas del briefing y consulta de eventos con límites explícitos; `contacto.html` → composición informativa sin canal real ni envío de datos. El menú inmersivo y los enlaces de pie dan acceso a cada página y retorno.

## Tipografía, medios y fuentes

La marca de texto «Villa Carae» es una composición original, no un logotipo oficial. Se utilizan pilas locales del sistema (Georgia/Times para voz editorial; Helvetica/Arial para navegación e información) para evitar fuentes de red y archivos con licencia no comprobada. La auditoría EXN-271 propone Source Serif 4 + Manrope con SIL OFL 1.1 como pareja empaquetable; no están instaladas localmente en este checkout, por eso se mantiene el fallback del sistema y no se copian fuentes observadas de Aman.

Las fotografías proceden de `assets/` del repositorio. Sus titulares/licencias y permisos de publicación no constan en el workspace. Se usan dentro del prototipo; no se afirma permiso de publicación. Se evita la foto con personas y la de matrículas. Las imágenes elegidas y pies describen contenido visible o datos del briefing, sin inventar prestaciones.

Referencia observada: https://www.aman.com/ (Chromium, 21-12-2026; 1440 × 900 y 390 × 844). Se observó cabecera compacta con menú y acción de reserva, entrada audiovisual a gran escala y continuación editorial por destinos y experiencias. La composición de Carae usa fotografías locales, jerarquía serif/sans de sistema, capítulo y ritmo propios; no reutiliza marca, texto, código ni medios del referente.

## Movimiento y acceso

1. Menú por capas con estados ARIA, foco, Escape y navegación normal.
2. Revelado de capítulos por entrada al viewport.
3. Desplazamiento sutil de imagen de portada al scroll en escritorio.
4. Galería de detalle en cada habitación, operable con click/tacto y teclado.

`prefers-reduced-motion` elimina desplazamiento/revelado animado y conserva contenido. Las imágenes tienen texto alternativo; los controles tienen nombres accesibles.

## Evidencia

Capturas full-page (escritorio y móvil, siete páginas) y recorrido grabado se guardan en `evidencia/`. Las decisiones y resultados se describen en `docs/research/EXN-269-aman.md`. No hay backend, dependencias externas, formulario operativo ni reserva real.
