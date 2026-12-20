# Preflight de investigación · EXN-251

**Fecha:** 2026-12-20
**Entorno:** app-server de Symphony, workspace de `EXN-251`
**Estado:** parcial; lanzamiento de Chromium pendiente de dependencias del sistema y la inspección web debe repetirse después.

## Gate y aislamiento

- Linear confirmó EXN-233, EXN-234 y EXN-235 en `Done`; sus PRs enlazadas son #1, #2 y #3. EXN-251 tenía estado `Todo` y se cambió a `In Progress` antes de editar.
- `pwd` y `git rev-parse --show-toplevel` apuntaron a `/home/jesus/code/symphony-workspaces/elixir-carae/EXN-251`. `git status --short --branch` mostró el checkout limpio en la rama del issue después de crearla.
- El proceso de Symphony corre desde `/home/jesus/repos/elixir-carae`, separado del root Git de este issue. No se editaron archivos de ese checkout.
- El `WORKFLOW.md` activo declara `required_labels: []`. Por tanto, en esta instancia el filtro no exige `carae-prototype`; el issue actual sí tiene esa etiqueta y el proyecto esperado, pero eso no demuestra que otros issues estén excluidos. No se cambió configuración global.

## Herramientas observadas

| Capacidad | Resultado observado | Evidencia y límite |
| --- | --- | --- |
| Linear | Disponible | MCP pudo leer issues, dependencias, documento maestro y comentarios, cambiar EXN-251 a `In Progress` y crear el único workpad. |
| Git | Disponible | `git status`, `git branch`, `git log` y el remoto `origin` funcionaron en el workspace. |
| GitHub CLI | Disponible | `gh version` devolvió `2.46.0`; `gh auth status` confirmó sesión para `ggronda` (la salida del token se redactó y no se guardó). |
| Red HTTP directa | Parcial | `curl -I -L --max-time 12 https://example.com` terminó con `curl: (35) Recv failure: Connection reset by peer`. Descargas de npm y `cdn.playwright.dev` sí funcionaron; no inferir que todos los hosts sean accesibles. |
| Hosts de referencias públicas | Disponibles por HTTPS | El 2026-12-20, `curl -sSIL --max-time 12` obtuvo HTTP 200 y TLS válido para `https://www.casangelina.com/`, `https://www.fincaserena.com/` y `https://www.aman.com/`. Solo se solicitaron cabeceras; no se descargó ni inspeccionó contenido. |
| Playwright CLI | Disponible por npx | `npx --yes --package @playwright/cli playwright-cli --version` devolvió `0.1.27`. No se añadió dependencia al sitio. |
| Chromium en app-server | No inicia | Se instaló Chromium en la caché del usuario. `playwright-cli open https://example.com --browser chromium` falló al cargar `libglib-2.0.so.0`; `ldd` encontró ausentes bibliotecas GLib/GObject/GIO, NSPR/NSS, ATK, CUPS, XKB, ALSA, GBM, Cairo/Pango y X11. No se generaron capturas ni se inspeccionó DOM/CSS con navegador. |
| Playwright MCP | No disponible | No aparece en las herramientas MCP de esta sesión. No se instaló un servidor adicional. |
| Logs pre-start de Symphony | No localizados | El proceso activo tiene stdout/stderr en su terminal (`/dev/pts/7`); no se encontró un archivo de log con nombre Symphony/app-server en las rutas locales revisadas. `.symphony/issue-budgets.term` es estado interno binario, no un log, y no se modificó ni se volcará. |

## Intentos y fallos relevantes

1. `npx --yes --package @playwright/cli playwright-cli open https://example.com` falló porque no existe Chrome de sistema en `/opt/google/chrome/chrome`.
2. `npx --yes --package playwright playwright install chrome` solicitó `sudo` para instalar Chrome y falló sin terminal/contraseña. No se elevó permiso ni se reintentó.
3. `npx --yes --package playwright playwright install chromium` descargó Chromium 161.0.8219.4 (revisión Playwright 1260), FFmpeg y headless shell a `~/.cache/ms-playwright`.
4. `npx --yes --package @playwright/cli playwright-cli install-browser chrome-for-testing` descargó la revisión 1259 que esperaba la CLI.
5. El lanzamiento explícito con `--browser chromium` encontró el ejecutable, pero el sistema no tiene sus bibliotecas compartidas. El paso bloqueado es la ejecución, no la descarga de la CLI o Chromium.
6. Retest de alternativa (2026-12-20): `command -v chromium chromium-browser google-chrome google-chrome-stable firefox` no encontró navegadores de sistema. El ejecutable cacheado `chromium-1260/chrome-linux64/chrome` también existe, pero `ldd` reporta las mismas 20 bibliotecas ausentes que la revisión 1259. No se repitió el lanzamiento, ya que el cambio de ejecutable no resuelve la causa del fallo.
7. Retest de distribución serverless (2026-12-20): `npm exec --yes --package=@sparticuz/chromium --package=playwright-core` descargó la herramienta solo a la caché temporal de npm, sin modificar dependencias del repo. Playwright intentó iniciar `/tmp/chromium`, pero el proceso terminó antes de abrir una página con `libnspr4.so: cannot open shared object file`. No se generaron capturas. Esta alternativa también depende de bibliotecas del sistema del app-server.

`ldd` reportó estos nombres exactos como ausentes: `libglib-2.0.so.0`, `libgobject-2.0.so.0`, `libgio-2.0.so.0`, `libnspr4.so`, `libnss3.so`, `libnssutil3.so`, `libsmime3.so`, `libatk-1.0.so.0`, `libatk-bridge-2.0.so.0`, `libcups.so.2`, `libxkbcommon.so.0`, `libasound.so.2`, `libgbm.so.1`, `libcairo.so.2`, `libpango-1.0.so.0`, `libXcomposite.so.1`, `libXdamage.so.1`, `libXfixes.so.3`, `libXrandr.so.2` y `libatspi.so.0`.

## Investigación visual y assets

- El plan maestro pide inspección pública con capturas escritorio/móvil y análisis de DOM/CSS; esta sesión no los completó. Las referencias propuestas incluyen Casa Angelina y Finca Serena para narrativa audiovisual, Aman/The Row/Vincent Van Duysen para composición y Hôtel Particulier/Axel Vervoordt para scroll e interacción.
- Repetir con Playwright CLI tras habilitar Chromium en la imagen del app-server: inspeccionar una referencia elegida en viewports de escritorio y móvil; guardar capturas internas en `output/playwright/`; anotar URL, fecha, dimensiones, observaciones de layout, jerarquía, navegación y estilos computados. No extraer código ni guardar medios de terceros.
- Se revisó `docs/assets-inventory.md`: hay imágenes y dos vídeos propios con derechos no documentados; hay personas identificables y matrículas en algunas fotos. Esta tarea no necesita recursos externos licenciados ni cambios al inventario. Confirmar permisos y privacidad antes de publicar cualquiera.

## Acción para reanudar

El operador debe incorporar al entorno del app-server las dependencias de ejecución de Chromium que reporta `ldd` (sin instalar desde el agente ni elevar privilegios), y confirmar el filtro de Symphony para que aplique proyecto `carae-web-4ce7d63b0acb`, etiqueta `carae-prototype`, estado permitido y dependencias completadas. Después, volver a ejecutar el comando de lanzamiento y capturas desktop/móvil. El preflight de filtro debe verificarse desde una configuración autorizada del runner; este workspace no debe cambiarla.

## Fuentes de herramientas

- [Plan compacto v2 en Linear](https://linear.app/exnaturalist/document/08-plan-compacto-v2-laboratorio-visual-y-18-entregables-dbcffcd99944)
- [Skill oficial Playwright CLI revisada](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright)
- [Chromium for serverless platforms](https://github.com/Sparticuz/chromium) (alternativa temporal ensayada; también bloqueada por `libnspr4.so` en el app-server)
- El repositorio `openai/skills` mostraba aviso deprecado al revisarlo; se conservó una adaptación mínima en `.agents/skills/playwright/` y no se copió la skill completa.
