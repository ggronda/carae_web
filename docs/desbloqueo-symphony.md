# Desbloqueo y relevo de Symphony

Guía de emergencia basada en la incidencia Carae Web del 22-12-2026. Ejecute las comprobaciones en el host del runner, desde la cuenta que lo administra. No borre worktrees, no fuerce claims y no mate procesos para “desatascar” la cola.

## Evidencia del incidente

Comprobado a las 13:59–14:01 CET:

- El proceso BEAM `158001` seguía vivo, con directorio de trabajo `/home/jesus/repos/elixir-carae`. El archivo activo era `log/symphony.log.2` (los archivos rotan; no existía un `symphony.log` sin sufijo en ese momento). El log recibió eventos hasta las 14:00:58.
- Codex arrancó la sesión de EXN-286 a las 13:58:08 y seguía emitiendo eventos en el log a las 14:00:58. Esto prueba que el runner y una sesión Codex estaban vivos; no prueba que el resto de la cola avanzara.
- A las 12:50:42 el `Orchestrator` terminó por un timeout de 5 s al pedir `WorkflowStore.settings` durante `terminal_state?/blocked_before_dispatch?`. Es un fallo confirmado en una consulta de configuración del ciclo de polling; la causa interna del timeout no está determinada.
- Entre 12:52 y 12:55 se agotaron tres intentos para EXN-282 y EXN-276. EXN-283, EXN-264, EXN-267, EXN-275 y EXN-277 registraron agotamiento de presupuesto durante la ejecución, en aproximadamente 1,0–1,5 s. Es evidencia de ejecuciones abortadas por presupuesto, no de trabajo completado.
- El estado de Linear contrastado en esta incidencia dejó EXN-283 en In Progress, EXN-284 en Backlog, EXN-282 en Todo, EXN-261 en Backlog, EXN-276 en Todo y EXN-264/267/275/277 en In Progress. Los workpads de EXN-283/284 registran cambios sin publicar en los workspaces; se deben preservar.
- GitHub: la lista de PR abiertas mostró solo #35 (EXN-282, draft). `GET /branches/main/protection` devolvió 404 “Branch not protected” y `/rulesets` devolvió 0. No hay protección de `main` que permita afirmar que una PR mergeada siguió un merge protegido.

### Revisión al retomar EXN-286, 15:10 CET

- Había un proceso `beam.smp` (PID `276880`, cwd `/home/jesus/repos/elixir-carae`) y el log `symphony.log.2` se actualizó a las 15:09. Las últimas líneas filtradas muestran despacho y arranque de EXN-288 a las 15:09:59, seguido de agotamiento de presupuesto a los 222 ms. Esto prueba actividad del runner, pero no recuperación sostenida ni progreso de Carae.
- En Linear, EXN-282 ya figuraba `In Progress` (el snapshot anterior decía `Todo`); EXN-283 `In Progress`, EXN-284 `Backlog`, EXN-261 `Backlog`, EXN-276 `Todo` y EXN-264/267/275/277 `In Progress`.
- Los nueve workspaces revisados seguían presentes. EXN-261, 264, 267, 275, 276, 277 y 283 tienen archivos sin seguimiento; sus ramas y artefactos deben preservarse. EXN-282 estaba limpio en `codex/exn-282-queue-handoff`; EXN-284 estaba limpio en `main`. No se hizo limpieza ni reencolado.
- Claims, sesiones activas completas y filtro cargado siguen sin poder verificarse desde este acceso. No se puede concluir que un issue `In Progress` sin línea reciente sea huérfano.

### Confirmado y pendiente de confirmar

| Estado | Hallazgo |
| --- | --- |
| Confirmado | Timeout de `WorkflowStore.settings` que terminó el `Orchestrator`; presupuestos de ejecución agotados en varios issues; proceso BEAM y la sesión Codex de EXN-286 vivos al observarlos. A las 15:10, el runner seguía activo y EXN-288 volvió a agotar su presupuesto a los 222 ms. |
| Confirmado | `main` sin branch protection ni rulesets en GitHub en la comprobación indicada. No saltarse esta carencia ni mergear como si hubiera protección. |
| No confirmado | La causa raíz del timeout, si Linear/GitHub tuvo un error de API transitorio, si el poller había recuperado sus ciclos después del timeout y qué claims persistían en el almacén. |
| No confirmado | El filtro efectivo cargado por la instancia. El `WORKFLOW.md` inspeccionado en `/home/jesus/repos/symphony/elixir/` tenía modificaciones locales; sus valores por sí solos no prueban qué configuración usa el proceso. |

## Comprobación rápida: ¿viven Symphony y Codex?

En este host, use PID y actividad del log juntos; la existencia de un PID por sí sola no acredita polling útil:

```sh
ps -p 158001 -o pid,etimes,comm
readlink /proc/158001/cwd
ls -lt /home/jesus/repos/elixir-carae/log/symphony.log*
rg -n 'Codex session (started|completed)|Dispatching issue|Orchestrator terminating|execution budget exhausted|Issue budget exhausted' /home/jesus/repos/elixir-carae/log/symphony.log*
```

Sustituya `158001` por el PID BEAM observado ahora; no copie el PID de este incidente como si fuera permanente. Para ver nuevos eventos sin imprimir prompts ni payloads, primero localice el archivo más reciente y filtre por categorías:

```sh
latest_log=$(ls -t /home/jesus/repos/elixir-carae/log/symphony.log* | head -n 1)
tail -F "$latest_log" | rg --line-buffered 'Dispatching issue|Codex session (started|completed)|Orchestrator terminating|execution budget exhausted|Issue budget exhausted'
```

Un `Dispatching issue` seguido de sesión iniciada, completada y un cambio observable de estado/artefactos acredita avance. Muchos `debug: Codex notification` solo acreditan actividad de la sesión actual.

## Claims, sesiones y worktrees huérfanos

1. Antes de reencolar, revise el dashboard/log del runner por `issue_identifier=EXN-…` y `session_id=…`; contraste cada sesión iniciada con su finalización. Pregunte al almacén de claims por el estado actual usando el dashboard o la herramienta operativa ya instalada. Esta incidencia no verificó una API de claims; no invente una llamada ni borre una reserva desde la base de datos.
2. Compare el issue, su workpad y sus PRs con el workspace. Comandos de solo lectura:

```sh
git -C /home/jesus/code/symphony-workspaces/elixir-carae/EXN-264 status --short --branch
git -C /home/jesus/code/symphony-workspaces/elixir-carae/EXN-264 worktree list --porcelain
find /home/jesus/code/symphony-workspaces/elixir-carae -mindepth 1 -maxdepth 1 -type d -name 'EXN-*' -print
```

Repita `git status` y `git worktree list` con cada directorio encontrado. En este entorno los workspaces de issues son directorios hermanos; `git worktree list` solo enseña worktrees enlazados a ese clon y no enumera los demás clones. Un issue en In Progress sin sesión viva puede ser huérfano, pero compruebe primero claims y actividad reciente. Conserve archivos sin seguimiento, capturas y ramas. No use `git clean`, `git worktree prune`, `reset --hard` ni borre carpetas como método de recuperación.

3. Antes de recuperar un workspace, registre rama, HEAD y estado. Mantenga un único agente por issue. Si no puede demostrar que una sesión/claim terminó, no reencole ese issue todavía: escale al operador del runner.

## Reconciliar Linear con GitHub y revisar el merge

Para cada issue, contraste su estado, rama, relaciones bloqueantes, workpad y enlaces de PR en Linear con estas lecturas:

```sh
gh pr list --repo ggronda/carae_web --state open --json number,title,headRefName,baseRefName,isDraft,url
gh pr list --repo ggronda/carae_web --state merged --search 'EXN-264' --json number,title,headRefName,mergedAt,url
git -C /home/jesus/code/symphony-workspaces/elixir-carae/EXN-264 ls-remote origin refs/heads/jesusggironda01/exn-264-web-completa-fase-2-vincent-van
```

Cambie issue, rama y búsqueda según el caso. Una carpeta completa o un commit local no equivale a PR mergeada. Solo cierre una entrega cuando PR, commit mergeado en `main` y estado de Linear coincidan.

Antes de mergear:

```sh
gh pr view 35 --repo ggronda/carae_web --json state,isDraft,mergeStateStatus,headRefName,baseRefName,reviews,statusCheckRollup,url
gh pr checks 35 --repo ggronda/carae_web
gh api repos/ggronda/carae_web/branches/main/protection
gh api repos/ggronda/carae_web/rulesets --jq '.[].name'
```

Inspeccione diff, comentarios generales, hilos inline, decisiones de revisión y checks requeridos. En este incidente la comprobación de protección falló con 404 y la lista de rulesets estaba vacía. Requiere que el operador configure la protección aprobada por el equipo; no use `--admin`, no desactive reglas ni fuerce el merge. La PR #35 draft es de EXN-282, no de EXN-286.

## Recuperar la cola sin duplicar trabajo

1. Capture el estado actual antes de tocar nada: PID/uptime, archivo y hora del log, issues elegibles, sesiones activas, claims, capacidad ocupada, rama/HEAD/estado de cada workspace y PR enlazadas.
2. Compruebe el filtro efectivo en el dashboard/configuración que realmente cargó el proceso: proyecto Carae Web, etiqueta `carae-prototype`, estados elegibles y dependencias bloqueantes. No deduzca el filtro cargado leyendo un `WORKFLOW.md` distinto o modificado.
3. Para un issue que ya no tenga sesión ni claim activos, conserve el workspace y ponga Linear en Todo. Deje al poller existente reclamarlo; observe un solo despacho y su progreso antes de liberar más trabajo. No abra otro runner para acelerar la cola.
4. Si el mismo error de `WorkflowStore.settings` vuelve a aparecer o el poller deja de avanzar, no reinicie a ciegas. El operador debe identificar cómo se lanzó el servicio y qué instancia posee el almacén, confirmar que no quedan sesiones Codex, preservar los workspaces y usar el mecanismo de parada/arranque ya establecido para esa instancia. Este incidente no verificó una unidad systemd, contenedor ni comando de lanzamiento; por eso no se prescribe `systemctl`, `docker compose` ni `kill`.
5. Tras un reinicio autorizado, comprobar un solo proceso BEAM, una sesión por issue, un ciclo de polling, un despacho elegible y cierre normal de sesión. Repetir la reconciliación Linear/GitHub antes de cerrar cualquier issue.

### Checklist de emergencia de 5 minutos

- [ ] `ps` confirma una instancia BEAM; anotar PID y uptime.
- [ ] El log más reciente avanza; buscar timeout, errores de API y agotamiento de presupuesto por issue.
- [ ] Consultar sesiones y claims; no duplicar ningún issue activo.
- [ ] Contrastar Linear, rama/HEAD/archivos locales y PR; preservar todo cambio no publicado.
- [ ] Revisar filtros y capacidad en la instancia cargada; reencolar solo un huérfano comprobado y observar su despacho.
- [ ] Antes de mergear, verificar checks, revisiones y protección real de `main`; parar si falta una regla requerida.

## Prevención y relevo automático

- Alertar cuando un ciclo de polling falle, `WorkflowStore.settings` exceda su timeout o un presupuesto expire; distinguir fallo de API, worker y almacenamiento en métricas/logs.
- Exponer en el dashboard configuración efectiva, capacidad ocupada/libre, claims con antigüedad, sesión Codex, último polling y último error por issue.
- Definir expiración/reclaim de claims con comprobación de sesión y worktree; exigir idempotencia antes de relanzar.
- Mantener límites de reintento con backoff y presupuesto suficiente para que arranque la sesión; un agotamiento debe quedar visible y pasar a revisión humana sin mantener falsamente un issue como trabajo activo.
- El relevo existente está en EXN-282 y su PR #35 abierta en draft. No se verificó un relevo automático completado. El operador debe terminar esa implementación, verificar protección de rama, CI y un ciclo real de relevo antes de declararlo operativo.

## Acciones que requieren operador

- Diagnosticar y corregir el timeout de `WorkflowStore.settings` en el checkout/proceso de Symphony, fuera del workspace de este issue.
- Verificar claims persistidos y sesiones activas desde el dashboard/almacén operativo; confirmar un único runner y recuperar claims solo con el mecanismo soportado.
- Configurar branch protection/rulesets aprobados para `main`; esta incidencia observó protección ausente.
- Confirmar derechos de las doce fotos que bloquean EXN-261 o aportar recursos autorizados. No reencolarlo mientras ese bloqueo siga vigente.
- Completar y demostrar EXN-282/relevo automático. Mantener EXN-284 en Backlog mientras siga aplicando su bloqueo operativo documentado.

## Entorno comprobado

- Workspace del issue: `/home/jesus/code/symphony-workspaces/elixir-carae/EXN-286`.
- Runner observado: `/home/jesus/repos/elixir-carae`; logs rotados bajo `log/symphony.log*`.
- Repositorio de aplicación: `ggronda/carae_web`; rama protegida esperada: `main` (protección no configurada en la comprobación del 22-12-2026).
- Fuente de evidencia: log local del runner y workpads de Linear EXN-283/284, contrastados con GitHub. No se copiaron secretos ni payloads de sesión.

## Atribución de los movimientos de EXN-286 · 22-12-2026

### Actor y secuencia verificados

El historial de actividad de Linear atribuye a **Jesús González Gironda** todas las transiciones de estado consultadas. En UTC:

| Hora | Transición | Actor |
| --- | --- | --- |
| 13:06:06 | In Progress → Backlog | Jesús González Gironda |
| 13:07:40 | Backlog → Todo | Jesús González Gironda |
| 13:08:58 | Todo → In Progress | Jesús González Gironda |
| 13:11:30 | In Progress → Backlog | Jesús González Gironda |
| 13:16:47 | Backlog → Todo | Jesús González Gironda |

El workpad de EXN-286, actualizado a las 13:11:29 UTC, ya enumeraba acciones pendientes del operador (diagnóstico del timeout del runner, claims/filtro y protección de `main`) y decía que, si un servicio externo o el operador debía actuar, el issue debía pasar a Backlog. La secuencia es compatible con esa instrucción y con una reactivación manual mientras persistían los bloqueos. Linear acredita al actor, pero no registra el motivo de cada cambio; por tanto, el motivo exacto es una inferencia, no un hecho demostrado.

### Qué hizo Symphony y qué no demuestra

El log rotado `/home/jesus/repos/elixir-carae/log/symphony.log.2` anota `Issue moved to non-active state ... state=Backlog; stopping active agent` a las 14:06:10 y 14:11:38 CET. Esto confirma que el runner observó Backlog y detuvo la sesión activa. No atribuye el cambio de estado a Symphony ni muestra una regla que lo haya efectuado. La atribución de Linear identifica a la persona que hizo ambas transiciones.

Más tarde, el mismo log registra despacho de EXN-286, EXN-287 y EXN-288 a las 14:17 CET. Para EXN-287, un primer intento se detuvo por timeout de 60 s del hook `after_create`; el reintento empezó a las 14:18:14 y la sesión Codex comenzó a las 14:19:05. El proceso BEAM seguía presente en la comprobación de las 14:20 CET. Esto demuestra actividad y elegibilidad observadas en ese ciclo, no que claims persistidos, filtro cargado o ciclos futuros estén sanos.

### Ajuste de procedimiento

La instrucción de enviar a Backlog cualquier issue con una dependencia externa puede aplazar también el trabajo urgente que sí puede continuar, como reconciliar evidencia y mantener su guía actualizada. Para issues urgentes, registrar la acción externa, responsable e impacto en `Blockers`, pero mantener la parte ejecutable elegible en Todo (o activa mientras se trabaja). Usar Backlog solo cuando el issue completo no pueda avanzar hasta que se resuelva esa acción. Al retomarlo, confirmar el blocker contra la evidencia actual antes de volver a aplazarlo. Este criterio quedó incorporado en `AGENTS.md` de este repositorio; no cambia la configuración ni el código de Symphony.

### Coordinación y fuentes

- EXN-283 confirmó en su workpad anterior la configuración declarada (polling 20 s, capacidad 5) y despacho de otros issues, pero indicó que claims y filtro efectivamente cargado no eran verificables desde ese acceso.
- EXN-286 volvió a Todo a las 13:16:47 UTC y el log registra su despacho a las 14:17 CET. En esa misma comprobación EXN-287 también fue despachado. La cola, por tanto, tenía trabajo elegible en ese momento; no se afirma que el relevo recurrente de EXN-282 esté terminado.
- Fuentes: historial y workpads de EXN-286/283 en Linear; `ps -eo pid,lstart,cmd` y eventos filtrados de `log/symphony.log.2`, observados el 22-12-2026 a las 14:20 CET; estado de PR #39. No se inspeccionaron claims ni se modificó el checkout de Symphony.

### Revalidación de elegibilidad · 22-12-2026

En una lectura posterior de solo lectura de `/home/jesus/repos/elixir-carae/log/symphony.log.2`, el runner registró despachos de EXN-283, EXN-286 y EXN-287 entre las 22:36:08 y 22:36:09 CET (21:36:08–09 UTC). Para EXN-287 también registró `Codex session started` a las 22:36:09 CET. El historial de Linear consultado a las 21:37 UTC situaba EXN-287 en Todo, EXN-286 en In Progress y EXN-283 en Todo. Es evidencia nueva de que la cola aceptó issues elegibles después de su reactivación; no confirma que la sesión terminara, que los claims estén sanos o que el filtro efectivo/configuración del runner sea correcto.

En la misma revisión de GitHub, la PR #39 seguía abierta y draft, y `GET /repos/ggronda/carae_web/branches/main/protection` devolvió 404 `Branch not protected`. El bloqueo de merge registrado en el workpad sigue vigente.
