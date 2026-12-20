# Preflight de investigación · EXN-251

**Fecha:** 2026-12-20
**Entorno:** app-server de Symphony, workspace de `EXN-251`
**Estado:** validado para el preflight de navegador y configuración; EXN-251 se reanuda con el flujo normal de Symphony.

## Gate y aislamiento

- Linear confirmó EXN-233, EXN-234 y EXN-235 en `Done`; sus PRs enlazadas son #1, #2 y #3. EXN-251 pasó a `Backlog` mientras esperaba la intervención sobre dependencias del sistema.
- `pwd` y `git rev-parse --show-toplevel` apuntaron a `/home/jesus/code/symphony-workspaces/elixir-carae/EXN-251`. `git status --short --branch` mostró el checkout limpio en la rama del issue después de crearla.
- El proceso de Symphony corre desde `/home/jesus/repos/elixir-carae`, separado del root Git de este issue. No se editaron archivos de ese checkout.
- Configuración efectiva revisada en `/home/jesus/repos/elixir-carae/WORKFLOW.md`: proyecto `carae-web-4ce7d63b0acb`, `required_labels: [carae-prototype]`, dos agentes concurrentes y `budgets.max_attempts: 3`. La implementación de Linear filtra el proyecto en la consulta, valida etiquetas al despachar y continuar, y conserva `blocked_by` hasta que cada dependencia esté en estado terminal.

## Herramientas observadas

| Capacidad | Resultado observado | Evidencia y límite |
| --- | --- | --- |
| Linear | Disponible | MCP pudo leer issues, dependencias, documento maestro y comentarios, cambiar EXN-251 a `In Progress` y crear el único workpad. |
| Git | Disponible | `git status`, `git branch`, `git log` y el remoto `origin` funcionaron en el workspace. |
| GitHub CLI | Disponible | `gh version` devolvió `2.46.0`; `gh auth status` confirmó sesión para `ggronda` (la salida del token se redactó y no se guardó). |
| Red HTTP directa | Parcial | `curl -I -L --max-time 12 https://example.com` terminó con `curl: (35) Recv failure: Connection reset by peer`. Descargas de npm y `cdn.playwright.dev` sí funcionaron; no inferir que todos los hosts sean accesibles. |
| Hosts de referencias públicas | Disponibles por HTTPS | El 2026-12-20, `curl -sSIL --max-time 12` obtuvo HTTP 200 y TLS válido para `https://www.casangelina.com/`, `https://www.fincaserena.com/` y `https://www.aman.com/`. Solo se solicitaron cabeceras; no se descargó ni inspeccionó contenido. |
| Playwright CLI | Disponible por npx | `npx --yes --package @playwright/cli playwright-cli --version` devolvió `0.1.27`. No se añadió dependencia al sitio. |
| Chromium en app-server | Funciona | El usuario instaló dependencias con el instalador oficial de Playwright. `ldd` ya no reporta bibliotecas ausentes y Chromium 161.0.8219.4 navega desde el mismo usuario (`uid=1000`, `jesus`) usado por Symphony. |
| Playwright MCP | No disponible | No aparece en las herramientas MCP de esta sesión. No se instaló un servidor adicional. |
| Logs de Symphony | Disponibles en el checkout | El handler rotativo escribe `log/symphony.log` desde el checkout de Symphony. Buscar `issue_identifier=EXN-251` o `session_id=...`; fallos anteriores a configurar el handler pueden aparecer en stderr del proceso de lanzamiento. `.symphony/issue-budgets.term` es estado interno binario y no se debe volcar. |

## Intentos y fallos relevantes

1. `npx --yes --package @playwright/cli playwright-cli open https://example.com` falló porque no existe Chrome de sistema en `/opt/google/chrome/chrome`.
2. `npx --yes --package playwright playwright install chrome` solicitó `sudo` para instalar Chrome y falló sin terminal/contraseña. No se elevó permiso ni se reintentó.
3. `npx --yes --package playwright playwright install chromium` descargó Chromium 161.0.8219.4 (revisión Playwright 1260), FFmpeg y headless shell a `~/.cache/ms-playwright`.
4. `npx --yes --package @playwright/cli playwright-cli install-browser chrome-for-testing` descargó la revisión 1259 que esperaba la CLI.
5. El lanzamiento explícito con `--browser chromium` encontró el ejecutable, pero el sistema no tiene sus bibliotecas compartidas. El paso bloqueado es la ejecución, no la descarga de la CLI o Chromium.
6. Retest de alternativa (2026-12-20): `command -v chromium chromium-browser google-chrome google-chrome-stable firefox` no encontró navegadores de sistema. El ejecutable cacheado `chromium-1260/chrome-linux64/chrome` también existe, pero `ldd` reporta las mismas 20 bibliotecas ausentes que la revisión 1259. No se repitió el lanzamiento, ya que el cambio de ejecutable no resuelve la causa del fallo.
7. Retest de distribución serverless (2026-12-20): `npm exec --yes --package=@sparticuz/chromium --package=playwright-core` descargó la herramienta solo a la caché temporal de npm, sin modificar dependencias del repo. Playwright intentó iniciar `/tmp/chromium`, pero el proceso terminó antes de abrir una página con `libnspr4.so: cannot open shared object file`. No se generaron capturas. Esta alternativa también depende de bibliotecas del sistema del app-server.
8. El usuario ejecutó la instalación oficial de dependencias del SO. `npx --yes --package playwright playwright install-deps chromium --dry-run` ahora devuelve `All system dependencies are installed.` y `ldd /home/jesus/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome` no tiene entradas `not found`.
9. `playwright-cli open https://www.casangelina.com/ --browser chromium` abrió la página real. Se inspeccionó el DOM, se leyeron estilos computados y se guardaron capturas de escritorio y móvil en `output/playwright/`. La ejecución fue bajo el mismo usuario y caché que usa el app-server.

`ldd` reportó estos nombres exactos como ausentes: `libglib-2.0.so.0`, `libgobject-2.0.so.0`, `libgio-2.0.so.0`, `libnspr4.so`, `libnss3.so`, `libnssutil3.so`, `libsmime3.so`, `libatk-1.0.so.0`, `libatk-bridge-2.0.so.0`, `libcups.so.2`, `libxkbcommon.so.0`, `libasound.so.2`, `libgbm.so.1`, `libcairo.so.2`, `libpango-1.0.so.0`, `libXcomposite.so.1`, `libXdamage.so.1`, `libXfixes.so.3`, `libXrandr.so.2` y `libatspi.so.0`.

## Diagnóstico de reintentos

Los logs de EXN-251 muestran ejecuciones de diez turnos que terminan normalmente, seguidas por otra ejecución tras 1 segundo mientras Linear mantiene el issue activo. `agent.max_turns` solo limita los turnos de una ejecución; el orquestador no tenía un límite total por issue y `budgets` estaba desactivado. Esto causaba comprobaciones repetidas aunque no hubiera una acción nueva.

La configuración local activa ahora limita cada issue a tres ejecuciones con el presupuesto persistente existente. Los errores recuperables conservan su backoff exponencial. Al agotar el límite, Symphony bloquea el issue y libera la plaza de ejecución; un cambio explícito de estado o etiqueta restablece el presupuesto con auditoría y permite reanudarlo. Los bloqueos externos deben documentarse en el Workpad y pasar a `Backlog` hasta que el operador los resuelva.

## Investigación visual y assets

- Referencia inspeccionada: `https://www.casangelina.com/`, título observado `Casa Angelina: Amalfi Coast Luxury Hotel - Book Now`.
- Escritorio: viewport 1440 × 1000. Móvil: viewport 390 × 844. Las capturas internas locales son `output/playwright/casangelina-desktop.png`, `output/playwright/casangelina-mobile.png`, `output/playwright/casangelina-desktop-viewport.png` y `output/playwright/casangelina-mobile-viewport.png`.
- DOM: la página no expone un elemento `main`; el contenido inicial usa `article`, hay 100 enlaces, 72 imágenes y 11 secciones/artículos observados. Hay capas flotantes de cookies y asistente. El estilo computado del primer `article` es `display: block`, ancho 390 px, fuente fallback `Times New Roman` y fondo transparente.
- En móvil `documentElement.scrollWidth` mide 390 px, pero `body.scrollWidth` llega a 843 px; hay contenido que excede el viewport. La captura sirve como evidencia visual para esta preparación, no como auditoría de accesibilidad ni diagnóstico del sitio de referencia.
- Verificación repetida con Playwright CLI 0.1.27 en este workspace: Chromium abrió la URL real, devolvió título y conteos DOM, y generó capturas del viewport en `output/playwright/casangelina-desktop-viewport.png` (1440 × 1000) y `output/playwright/casangelina-mobile-viewport.png` (390 × 844). Las capturas son artefactos internos locales y no se adjuntan a la PR.
- Las referencias adicionales propuestas incluyen Finca Serena para narrativa audiovisual, Aman/The Row/Vincent Van Duysen para composición y Hôtel Particulier/Axel Vervoordt para scroll e interacción. No se extrajo código, texto, ni medios de terceros.
- Se revisó `docs/assets-inventory.md`: hay imágenes y dos vídeos propios con derechos no documentados; hay personas identificables y matrículas en algunas fotos. Esta tarea no necesita recursos externos licenciados ni cambios al inventario. Confirmar permisos y privacidad antes de publicar cualquiera.

## Estado de reanudación

Chromium y las bibliotecas del sistema ya funcionan para el usuario del app-server. Futuros workspaces ejecutados por `jesus` reutilizan `~/.cache/ms-playwright`; no necesitan volver a descargar Chromium ni instalar bibliotecas del sistema. El test real de navegación y capturas ya quedó completado.

La configuración del filtro ya está aplicada localmente en Symphony. EXN-251 tiene etiqueta `carae-prototype` y su dependencia EXN-235 está en `Done`. El presupuesto persistente muestra cuatro intentos previos; antes de reanudarlo se reseteará mediante la función auditada de Symphony. El límite nuevo es tres ejecuciones; el cambio explícito de `Backlog` a `In Progress` permite una recuperación supervisada.

## Fuentes de herramientas

- [Plan compacto v2 en Linear](https://linear.app/exnaturalist/document/08-plan-compacto-v2-laboratorio-visual-y-18-entregables-dbcffcd99944)
- [Skill oficial Playwright CLI revisada](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright)
- [Chromium for serverless platforms](https://github.com/Sparticuz/chromium) (alternativa temporal ensayada; también bloqueada por `libnspr4.so` en el app-server)
- El repositorio `openai/skills` mostraba aviso deprecado al revisarlo; se conservó una adaptación mínima en `.agents/skills/playwright/` y no se copió la skill completa.
