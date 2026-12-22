# EXN-288 · Estado del runner y relevo para operador

Diagnóstico iniciado el 22-12-2026 a las 15:09 CET; las observaciones posteriores se fechan en cada sección. No se modificó ni reinició el checkout de Symphony ni se liberó ningún claim.

## Actualización del 22-12-2026, 22:14 CET

El diagnóstico se reanudó desde el app-server del workspace EXN-288. Solo se leyeron procesos y logs del runner; no se modificó el checkout de Symphony ni se tocaron claims.

- A las 22:12:16 CET apareció un único proceso `./bin/symphony`, PID `284629`, iniciado por `make run-symphony`, con TTY `pts/5`. Su stdout apunta a `/dev/pts/5`. Esto sustituye el snapshot de las 22:05: el PID `276880` ya no es la instancia observada.
- El log `/home/jesus/repos/elixir-carae/log/symphony.log.2` avanzó de 1,435,380 bytes a las 22:12:55 a 1,522,133 bytes a las 22:14:11. No se observó una nueva terminación del `Orchestrator` en el extracto consultado. El log registra dispatch de EXN-282, EXN-283, EXN-288, EXN-264 y EXN-267 entre 22:12:18 y 22:12:18, y el inicio de sus sesiones entre 22:12:22 y 22:12:24.
- Se correlacionaron cinco procesos `codex ... app-server` con los cwd y sesiones iniciadas: EXN-282 (PID `284685`, sesión `01a29f99-1141-7eb2-bb31-fa25f2958e37-01a29f99-1f1a-7a21-98b8-69337555832a`), EXN-283 (`284709`, `01a29f99-115b-7fd0-bd16-34c271014c03-01a29f99-2312-73a2-8686-a6e31bb47e2b`), EXN-288 (`284747`, `01a29f99-11dc-7e43-9816-4d6c4820a49e-01a29f99-28c8-7953-b682-b3fe206ea1ce`), EXN-264 (`284777`, `01a29f99-1231-7d50-a85f-582a60296ff5-01a29f99-1f80-70d3-a981-7c92dca74a8b`) y EXN-267 (`284820`, `01a29f99-1295-7c02-a911-a8a4d5a3aced-01a29f99-2676-7b02-b328-cd530a3d532d`). Los cinco seguían vivos a las 22:14:11. El log también muestra que EXN-288 alcanzó `agent.max_turns` en el attempt 2 a las 15:09:58, tuvo un attempt 3 agotado por presupuesto a las 15:09:59 y volvió a despacharse a las 22:12:18 como attempt 3/retry 0.
- La capacidad operativa observable está ocupada por cinco workers, igual al máximo de cinco registrado antes. La coincidencia entre dispatches, sesiones iniciadas y cwd confirma ejecución activa de esos issues, pero no permite leer el mapa interno de claims ni verificar si cada claim está sano. El archivo registra avance de actividad hasta 22:14, pero no incluye un evento explícito de polling completado; no se afirma un ciclo de polling estable.
- El proceso actual está ligado a `pts/5`, no a la `pts/7` del registro histórico ni a la instancia sin TTY observada a las 22:05. La vista del dashboard sigue requiriendo acceso a esa terminal.

Conclusión actual: el despacho volvió a funcionar tras el arranque observado a las 22:12, con cinco workers concurrentes. Aún faltan la correlación directa de claims/sesiones desde `pts/5`, un ciclo de polling explícito y la configuración aprobada de branch protection para `main`. No se liberó ni reencoló ningún issue y no se alteraron otros estados de Linear.

## Reconciliación de cola del 22-12-2026, 22:16 CET

La consulta posterior de Linear mostró que EXN-282 cambió a `Backlog` a las 22:14:50 CET, después de su dispatch de las 22:12:18. A las 22:15:01 el runner registró `Issue moved to non-active state ... state=Backlog; stopping active agent`; a las 22:15:02 despachó EXN-275, que Linear muestra `In Progress`, `carae-prototype` y sin bloqueantes entrantes incompletos. No fue una transición realizada desde EXN-288. El proceso de EXN-282 ya no aparecía en la inspección de procesos a las 22:16:19.

EXN-267 completó su primer turno a las 22:15:10 y Symphony registró inmediatamente `Continuing agent run`; a las 22:16:19 el proceso seguía vivo. La inspección a esa hora encontró cinco workers con cwd EXN-283, EXN-288, EXN-264, EXN-267 y EXN-275. Linear mantiene 283/264/267/275 en `In Progress`; EXN-282 queda `Backlog`. Las dependencias bloqueantes de 264, 267 y 275 (EXN-235/251/271) aparecen `Done`; EXN-288 no tiene dependencias bloqueantes.

Esta secuencia demuestra observación de cambio de estado, detención del worker no activo y despacho posterior de otro issue, además de continuación normal de EXN-267. Es evidencia de que el runner está reconciliando y reasignando capacidad; no revela el mapa interno de claims. No se cambiaron estados ni se borraron artefactos. Sigue pendiente capturar el dashboard de `pts/5` para ver claims/slots directamente y configurar reglas aprobadas en GitHub para `main`.

## Actualización del 22-12-2026, 22:41 CET

Desde el app-server de EXN-288 se observó el runner en solo lectura. La única mutación de estado de esta reanudación fue devolver EXN-288 a `In Progress`, porque Linear lo presentaba en `Todo` al comenzar; no se tocó el checkout de Symphony ni se modificaron claims.

- Hay un solo proceso `./bin/symphony`: PID `307943`, iniciado a las 22:36:05 CET por `make run-symphony`, asociado a `pts/5`; su stdout apunta a `/dev/pts/5`. No se encontró listener TCP de BEAM/Symphony. El log `/home/jesus/repos/elixir-carae/log/symphony.log.2` avanzaba y tenía 2,362,724 bytes a las 22:41:24.
- El runner despachó EXN-282/283/284/286/287 a las 22:36:08–22:36:09 e inició sesiones para los cinco. A las 22:40:15 observó EXN-287 en Backlog y registró que detenía su agente. Al restaurar EXN-288 a `In Progress`, despachó su attempt 4/retry 0 a las 22:40:20 y registró inicio de sesión a las 22:40:21 (`01a29fb2-bba4-7391-838a-486fcb902531-01a29fb2-be2a-7e92-9190-bb6bc1b262fe`).
- A las 22:40:56 se observaron cinco procesos Codex con cwd EXN-282, EXN-283, EXN-284, EXN-286 y EXN-288. Cuatro databan de 22:36:07–22:36:08; EXN-288 databa de 22:40:19. Esto confirma cinco workers vivos frente al máximo configurado de cinco, pero no demuestra directamente que los cinco claims sigan sanos ni cuántos slots reporta el Orchestrator.
- Linear consultado a las 22:41 mantiene EXN-282/283/284/286/288 en `In Progress` con `carae-prototype`; EXN-287 está en `Backlog`. EXN-288 no tiene bloqueantes entrantes. El log actual muestra dispatch e inicio de sesiones, pero la búsqueda en el extracto posterior al arranque no encontró un evento explícito de poll completado ni de `WorkflowStore.settings`. Por tanto, todavía no se declara estable el polling ni resuelto el timeout histórico.
- GitHub mantiene la PR #40 abierta, no draft y `MERGEABLE`, sobre HEAD `a1c252b43e948ae826d81792d50f83525bee7b70`; no hay comentarios, reviews ni checks reportados. `GET /branches/main/protection` devuelve 404 `Branch not protected`; rulesets está vacío. El diff de la PR contiene únicamente `docs/desbloqueo-symphony.md`.

Conclusión: el despacho y la capacidad de cinco agentes están activos y se observó reconciliación al detener EXN-287 tras su cambio a Backlog. La sesión de EXN-288 está activa, así que no debe reencolarse. Claims internos, resultado del polling, causa del timeout y merge protegido siguen sin evidencia suficiente. La transición de EXN-288 a `In Progress` corrige el estado que Linear presentaba al iniciar esta ejecución y no altera otros issues.

## Reconciliación de cola del 22-12-2026, 22:43 CET

Una segunda captura, hecha después del push documental, muestra que la capacidad volvió a cambiar. El log avanzó a 2,465,791 bytes a las 22:43:12. El BEAM sigue siendo PID `307943` en `pts/5`.

- A las 22:42:35 se completó la sesión de EXN-286. A las 22:42:41 Symphony observó EXN-282 y EXN-284 en `Backlog` y registró que detenía ambos agentes. A las 22:42:42 despachó EXN-276 (attempt 2/retry 0) e inició su sesión a las 22:42:42.
- La captura de procesos posterior encontró tres `app-server` con cwd EXN-283, EXN-288 y EXN-276. Linear consultado a las 22:43 muestra EXN-282/284/286/287 en `Backlog`, EXN-283/288 en `In Progress` y EXN-276 en `Todo`. No atribuyo esas transiciones a EXN-288 ni infiero el estado interno de claims a partir del conteo de procesos.
- La caída de cinco a tres procesos coincide con finalizaciones/cambios a `Backlog` observados en el log, y el runner reasignó al menos una capacidad a EXN-276. Es evidencia adicional de reasignación. No hay evento explícito de poll completado en el tramo consultado ni vista del mapa `running`/slots; no se declara resuelto el polling ni calculada la capacidad libre interna.
- A las 22:45:59 el mismo log había crecido hasta 2,572,496 bytes. Una observación acotada de 45 s con `tail -F` seguida de filtros para `poll`, `WorkflowStore`, dispatch y terminaciones no devolvió eventos coincidentes. El archivo sí recibió actividad, pero esa captura no demuestra que haya terminado un ciclo de polling.

La guía conserva el snapshot anterior como historial y estos son los datos más recientes observados. No reencolar EXN-288 mientras su proceso/sesión siga activo. Preservar los workspaces de EXN-282/284/286/287 y confirmar sus ramas, cambios y PRs antes de cualquier nuevo dispatch.

## Actualización del 22-12-2026, 22:47 CET

El BEAM PID `307943` seguía activo en `pts/5`. El log tenía 2,700,191 bytes a las 22:47:36. A las 22:46:17 el turno 1 de EXN-283 completó normalmente y Symphony inició su continuación; a las 22:47:04 ocurrió lo mismo con EXN-288. EXN-276 completó su sesión a las 22:47:04. El snapshot de procesos a las 22:47:30 encontró dos workers, con cwd EXN-283 y EXN-288.

La secuencia acredita continuaciones normales y liberación/reducción de workers; EXN-288 mantiene una sesión activa. El log sigue sin exponer explícitamente un poll completado ni el mapa de claims/slots. No se reinició el runner ni se modificaron otros issues. GitHub ahora informa `MERGEABLE` para la PR #40 en HEAD `67b65681c6f62ba5b55a81ebf03da80a1c4d0e30`, pero `main` sigue sin protección ni rulesets.

## Auditoría de relevo del 22-12-2026, 22:50 CET

Se revisaron en solo lectura Linear, los workpads de EXN-282/284/286/287 y los workspaces que ya existen. Linear muestra ahora EXN-261/276/282/284/286/287 en `Backlog`, EXN-283 en `Canceled` y EXN-288 en `In Progress`. El workspace de cada uno de EXN-282/284/286/287 está limpio; no se borraron ni alteraron ramas ni archivos.

- EXN-282 mantiene el workspace `codex/exn-282-queue-handoff` limpio y PR #35 abierta/draft. Su workpad pide al operador habilitar un workspace autorizado de Symphony y no reencolar otros issues sin health check que pruebe que no hay agente vivo.
- EXN-284 está en `main` limpio y no tiene PR propia observada. Su workpad condiciona la reanudación a confirmar derechos de las fotos de EXN-261 y observar claim/avance de EXN-276. Linear muestra ambos en Backlog en esta consulta.
- EXN-286 conserva su rama limpia y PR #39 abierta/draft, con diff de `README.md` y `docs/desbloqueo-symphony.md`. Su workpad deja pendientes la vista de claims/sesiones y la protección aprobada de `main`.
- EXN-287 conserva su rama limpia y PR #41 abierta/draft, apilada sobre #39. Su workpad pide resolver #39 y proteger `main` antes de reanudarla.
- PR #35 y #39 reportan `MERGEABLE`; #41 sigue con mergeability `UNKNOWN`. No hay comentarios, reviews ni checks reportados en esas PRs.
- A las 22:50:21 el log había crecido hasta 2,730,013 bytes. La inspección encontró solo el worker de EXN-288; Linear muestra EXN-283 como `Canceled`, pero en el tramo de log consultado no se encontró el evento de transición ni su actor. No se cambia ese estado ni se interpreta la ausencia de worker como evidencia suficiente sobre claims.

No se reencolaron los otros mantenimientos: sus workpads registran bloqueos o condiciones de reanudación explícitos, y las PRs/workspaces conservan su trabajo publicado. El único issue que este workspace reactiva y atiende es EXN-288. La protección de `main` y el dashboard actual siguen siendo acciones del operador.

## Continuación de EXN-288 del 22-12-2026, 22:52 CET

El log registró que la sesión de EXN-288 terminó normalmente su turno 2 a las 22:52:07, Symphony inició la continuación e informó una nueva sesión a las 22:52:07. El proceso Codex de EXN-288 seguía vivo en el snapshot siguiente; el BEAM PID `307943` permanece en `pts/5`. Esto confirma continuidad real de desarrollo en el issue, sin demostrar polling estable ni revelar el estado interno de slots/claims.

A las 22:55:25 el turno 3 de EXN-288 también terminó normalmente; Symphony inició el turno 4 y registró su nueva sesión (`01a29fb2-bba4-7391-838a-486fcb902531-01a29fc0-8b55-76b2-ad41-8c6185eae1dc`). El log seguía creciendo a las 22:55:34. Linear mantiene EXN-288 en `In Progress`. No hay cambios nuevos en protección de `main`; la evidencia del proceso no sustituye la captura del dashboard de claims/polling.

## Actualización del 22-12-2026, 22:05 CET

El host volvió a ser observable desde el workspace de EXN-288. Esta comprobación fue de solo lectura; no se inspeccionó ni modificó código de Symphony.

- Hay un solo proceso `./bin/symphony`, PID `276880`, activo desde las 22:03:11 CET con cwd `/home/jesus/repos/elixir-carae`. No tiene listener TCP visible y los logs de `/home/jesus/repos/elixir-carae/log/` no han avanzado desde las 15:09 CET. El stdout/stderr del BEAM apunta a un socket, no a esos archivos. No se pudo leer el dashboard de terminal desde esta sesión ni observar un resultado de polling.
- Se observaron cinco procesos `codex ... app-server` hijos del BEAM, iniciados a las 22:03:13 CET; sus cwd son EXN-282, EXN-283, EXN-286, EXN-288 y EXN-264. El proceso de EXN-288 es esta sesión de trabajo. Esto confirma cinco workers activos por workspace y concuerda con el máximo de cinco leído previamente del WORKFLOW, pero no permite leer el mapa `running`/claims en memoria ni atribuir IDs de sesión.
- Linear consultado a las 22:04 CET sigue mostrando EXN-288 In Progress con `carae-prototype` y sin relaciones bloqueantes. Entre los issues relevantes, EXN-282/283/286/288/264 figuran In Progress y tienen un proceso Codex por workspace. EXN-267/275/277 también figuran In Progress, pero no tienen proceso Codex visible en esta instancia. Sus workspaces mantienen archivos sin seguimiento: 267 incluye prototipo y capturas de Playwright; 275 incluye prototipo y capturas; 277 incluye prototipo, capturas y un recorrido WebM. EXN-283 conserva su documento de investigación sin seguimiento. EXN-264, que sí está activo, también tiene artefactos sin seguimiento. No se borró ni reencoló ningún workspace.
- El snapshot completo consultado en Linear para el equipo EXN y etiqueta `carae-prototype` encontró EXN-287/284/261 en Backlog, EXN-285/276/245/250 en Todo; los demás estados relevantes se indican arriba. EXN-287 conserva PR #41 draft; EXN-286 y EXN-282 conservan PRs #39 y #35 draft. Las transiciones o prioridades de esos issues no se cambiaron.
- PR #40 sigue abierta, ya no está en draft, está `mergeable=true`/`clean`, y apunta al HEAD probado `0a37a0a249b8ca780a0af17890839b7339465af1`. No hay comentarios de conversación, comentarios inline, reviews ni check runs. `GET /branches/main/protection` sigue devolviendo 404 `Branch not protected`; rulesets: 0. No hay merge protegido disponible.
- Una primera repetición de la auditoría de workspaces falló porque el `PATH` de esta sesión no contiene `git`, `gh`, `ps` ni `rg`; el mismo inventario se completó después usando rutas absolutas para `git`, `gh` y `ps`. No hubo cambios como resultado de ese fallo.

La capacidad configurada está ocupada según los cinco procesos observados. No se puede afirmar qué claims internos conserva el Orchestrator para EXN-267/275/277, confirmar que estén huérfanos ni medir polling estable sin su dashboard o logs vivos. Antes de reencolar cualquiera, el operador debe correlacionar el snapshot `running`/claims con sesiones y estos workspaces; preservar todo el contenido no publicado. La indicación previa de que el dashboard solo está en `pts/7` debe verificarse contra el PID actual: el proceso observado ahora no tiene TTY asignado.

## Evidencia observada

- En la inspección inicial, el runner BEAM `158001` estaba activo en `/home/jesus/repos/elixir-carae`, con padre `make run-symphony`. A las 14:37:59 el PID BEAM activo era `252800` y había empezado a las 14:37:25. Los logs estaban rotados en `log/symphony.log.1` y `log/symphony.log.2`. El directorio `.git` de esa ruta está vacío, por lo que `git -C /home/jesus/repos/elixir-carae status` falla con `not a git repository`. No se pudo comprobar desde aquí el commit ni el estado de ese checkout.
- Existe otro checkout Git en `/home/jesus/repos/symphony` (rama `main`, tres commits por delante de `origin/main`) con 11 archivos versionados modificados y archivos nuevos en budgets/tests/reports. Su `WORKFLOW.md` y `orchestrator.ex` no son idénticos a los del directorio desde donde corre el BEAM. No se editaron ni copiaron archivos entre ambos; preserve los cambios locales y confirme qué revisión debe desplegarse.
- El proceso conserva `LINEAR_PROJECT_SLUG=carae-web-4ce7d63b0acb`. El `WORKFLOW.md` desde el que se lanzó configura la etiqueta `carae-prototype`, estados activos Todo/In Progress/In Review/Merging, intervalo de polling de 20 s y máximo de cinco agentes. Esto verifica los valores de entrada en disco y entorno; no expone el contador de slots ni la lista de claims de la instancia.
- Se confirmó ejecución real y continuación: EXN-288 se despachó a las 14:17:04; los turnos 1, 2 y 3 terminaron normalmente a las 14:27:12, 14:30:40 y 14:32:40. Symphony registró `Continuing agent run` tras cada cierre e inició el turno 4 a las 14:32:41, sesión `01a29de6-e3e5-75d2-a7d5-df3fc2aaff62-01a29df4-449b-7c32-84e2-fe325aa574c4`. No aparece cierre de esa sesión en el log antes del nuevo BEAM. El BEAM arrancó a las 14:37:25; a las 14:37:27 Symphony despachó attempt 2 (retry 0) y a las 14:37:29 inició la sesión `01a29df8-a441-70b0-90fa-69082c7924a5-01a29df8-aab7-7c10-a436-583195ba20b6`. Los turnos 1–7 del attempt 2 terminaron normalmente a las 14:43:29, 14:48:17, 14:53:40, 14:56:45, 14:58:24, 15:01:45 y 15:04:43; el turno 8 terminó a las 15:06:34 y el 9 a las 15:08:15, con continuación inmediata tras cada cierre. Symphony inició inmediatamente el turno 10 con la sesión `01a29df8-a441-70b0-90fa-69082c7924a5-01a29e14-d71f-71d3-a5df-9f7bb9a6b395`, activa a las 15:08:27. No aparece otra terminación del `Orchestrator` desde las 12:55. Esto verifica despacho, nueve continuaciones y actividad sostenida del proceso; no verifica el resultado de cada poll de 20 s ni permite medir slots libres.
- En la inspección de las 14:29 CET, `ps` mostró un proceso `codex ... app-server` bajo el runner. El recuento de procesos no identifica por sí mismo el issue asociado ni equivale al número de claims/slots ocupados.
- El código de `StatusDashboard` permite mostrar una URL de observabilidad Phoenix si se configura `server.port`. El `WORKFLOW.md` del runner no define servidor/puerto y `ss -ltnp` no muestra sockets TCP propiedad de BEAM/Symphony; no hay endpoint HTTP local activo observable para consultar el snapshot.
- La alternativa actual es el dashboard en terminal: el proceso `make run-symphony` está ligado a `pts/7` y `StatusDashboard` escribe ahí con `IO.write`. `tmux` y `screen` no están instalados en este host, así que desde este shell no hay captura de esa terminal; el operador debe abrir/inspeccionar la terminal existente del runner.
- Los logs rotados contienen 13 terminaciones del `Orchestrator`, todas por el mismo timeout de 5 s en `GenServer.call(SymphonyElixir.WorkflowStore, :settings, 5000)`: 20-12 a las 22:11, 22:16, 22:25 y 22:26; 21-12 a las 14:43, 14:45, 15:12 y 15:19; 22-12 a las 11:11, 11:23, 11:36, 12:50 y 12:55 CET. La última es a las 12:55; no aparece otra en los logs disponibles después. En el evento de las 12:55 el estado mostraba `max_concurrent_agents: 5`, un poll en curso y tareas registradas; no prueba la capacidad libre actual.
- La lectura del código en el mismo directorio desde donde se lanzó el runner muestra que `running` y `claimed` viven en el estado en memoria del `Orchestrator`. `AgentRuntimeSupervisor` agrupa `Task.Supervisor` y `Orchestrator` con estrategia `:one_for_all`; una caída del `Orchestrator` reinicia también el supervisor de tareas y reconstruye el conjunto de claims. No aparece un almacén persistente de claims en ese flujo. Los workspaces son directorios separados: hay que comprobar sus archivos antes de permitir un despacho nuevo. No se encontró una vista accesible del estado actual en memoria; por eso el número actual de slots ocupados sigue sin verificarse.
- A las 14:37:27 el log registró agotamiento de presupuesto/reintentos para EXN-282, 283, 286, 264, 267, 275, 276 y 277. Linear a las 14:38 seguía mostrando EXN-283, 277, 275, 267 y 264 en In Progress; EXN-282, 276 y 286 en Todo; EXN-287, 284 y 261 en Backlog. Un agotamiento no demuestra que el trabajo esté completo; hay que inspeccionar cada workspace/PR antes de reencolar o cambiar estado. También se registró previamente un timeout de `after_create` para EXN-287.
- Auditoría de workspaces en solo lectura a las 14:44: EXN-282 (Todo) tiene rama propia limpia y PR #35 draft; EXN-286 (Todo) tiene rama propia limpia y PR #39 draft. EXN-287 (Backlog) tiene PR #41 draft. EXN-283 (In Progress) está en rama `main` con un archivo sin seguimiento en `docs/research/`. EXN-264, 267, 275, 276 y 277 tienen de 31 a 41 archivos sin seguimiento cada uno, sin cambios en archivos versionados; se observaron entre ellos rutas `output/playwright/` y `prototipos/completos/`. Estos archivos deben preservarse e inspeccionarse en sus workspaces antes de cualquier reencolado; no se limpiaron ni cambiaron esos issues.
- El arranque del nuevo intento produjo la advertencia de que `bubblewrap` no estaba en PATH; Codex indicó que usaría el `bubblewrap` empaquetado. No se observó un fallo de inicio atribuible a esa advertencia.
- GitHub muestra PR #39 (EXN-286), #35 (EXN-282) y #41 (EXN-287) abiertas en draft, sin comentarios, revisiones ni checks reportados. `GET /branches/main/protection` devuelve 404 `Branch not protected`; la lista de rulesets está vacía. No se puede afirmar que un merge actual esté protegido.

## Comandos de solo lectura

Ejecutar en el host del runner. Los PID y nombres de log rotado cambian; localizar los actuales antes de usarlos.

```sh
ps -eo pid,ppid,stat,etimes,args | rg 'make run-symphony|./bin/symphony'
runner_pid=$(pgrep -n -f '^./bin/symphony')
readlink "/proc/$runner_pid/cwd"
ps -eo pid,ppid,stat,etimes,args | rg 'beam.smp|codex.*app-server|erl_child_setup'
ss -ltnp | rg 'beam|symphony'
ls -lt /home/jesus/repos/elixir-carae/log/symphony.log*
latest_log=$(ls -t /home/jesus/repos/elixir-carae/log/symphony.log.[0-9]* | head -n 1)
tail -F "$latest_log" | rg --line-buffered 'Dispatching issue|Codex session (started|completed)|Orchestrator terminating|execution budget exhausted|Issue budget exhausted|Workspace hook timed out'
```

Para revisar un issue concreto sin imprimir el flujo de tokens de Codex:

```sh
rg -n 'issue_identifier=EXN-288|issue_id=fbcd8615-b77a-4738-8042-3d2384fb5deb' /home/jesus/repos/elixir-carae/log/symphony.log*
```

Para correlacionar workers vivos por su workspace cuando los logs no avanzan (solo PIDs, cwd y terminal/socket):

```sh
runner_pid=$(pgrep -n -f '^./bin/symphony')
child_setup_pid=$(pgrep -P "$runner_pid" -f '^erl_child_setup')
ps -p "$runner_pid" -o pid,ppid,stat,etimes,tty,lstart,args
for worker_pid in $(pgrep -P "$child_setup_pid" -f '^codex .*app-server'); do
  ps -p "$worker_pid" -o pid,ppid,stat,etimes,lstart,args
  readlink "/proc/$worker_pid/cwd"
done
readlink "/proc/$runner_pid/fd/1"
ss -xap | rg "$runner_pid|symphony"
```

Un cwd de workspace demuestra un proceso agente vivo allí; por sí solo no prueba que exista un claim sano, que la sesión esté progresando o que el siguiente poll haya terminado.

Comprobar el workspace y la protección de GitHub sin cambiar nada:

```sh
git -C /home/jesus/code/symphony-workspaces/elixir-carae/EXN-288 status --short --branch
git -C /home/jesus/code/symphony-workspaces/elixir-carae/EXN-288 log -1 --format='%H %s'
git -C /home/jesus/repos/symphony status --short --branch
cmp -s /home/jesus/repos/elixir-carae/lib/symphony_elixir/orchestrator.ex /home/jesus/repos/symphony/elixir/lib/symphony_elixir/orchestrator.ex; printf 'orchestrator cmp exit=%s (0 identical, 1 different)\n' "$?"
gh pr list --repo ggronda/carae_web --state open --json number,title,headRefName,isDraft,url
gh api repos/ggronda/carae_web/branches/main/protection
gh api repos/ggronda/carae_web/rulesets --jq '.[].name'
```

## Acción pendiente del operador

El checkout visible del runner no tiene metadatos Git y no está disponible un dashboard o interfaz soportada de claims/slots. Por eso no es seguro determinar desde este workspace qué otros issues conservan claim o cuántos slots están ocupados. El operador debe:

1. Abrir la terminal existente `pts/5` del BEAM PID `307943` y registrar el snapshot de `running`, slots libres/ocupados, sesión asociada y último polling/error. Los claims son memoria del `Orchestrator`; no buscar ni borrar filas de una base de datos no documentada. Correlacionar el dashboard con los tres cwd observados más recientemente (EXN-283/288/276) y las sesiones de los logs. Los PIDs cambian; repetir `ps` y `readlink` antes de actuar.
2. Verificar que hay una sola instancia BEAM y contrastar cada worker actual con sesión, workspace, rama/HEAD, archivos y PR. Mantener el workspace de todo trabajo sin publicar.
3. No reencolar EXN-288 mientras su sesión actual siga activa. Reencolar otro issue solo después de comprobar que terminó tanto sesión como claim; restaurar un solo issue y observar un ciclo de 20 s y un despacho antes de continuar.
4. Diagnosticar por qué `WorkflowStore.settings` excedió el timeout y confirmar al menos un ciclo de polling estable en la instancia actual. El proceso de esta sesión no puede capturar la salida de `pts/5`; el log avanza, pero no registra explícitamente el poll completado. No reiniciar ni editar la instancia en ejecución hasta identificar su mecanismo de supervisión y confirmar que las sesiones están preservadas.
5. Configurar y verificar las protecciones aprobadas para `main` antes de usar el flujo de merge protegido. Las PR #39, #35 y #41 son mantenimientos relacionados y siguen draft; #39 ya contiene una guía de recuperación. Integrar este snapshot en la guía común al coordinar esas PRs, preservando la auditoría de cada issue.

No se ejecutó ninguna mutación de claim, proceso o PR. EXN-288 se movió de `Todo` a `In Progress` tras comprobar el estado inicial y volvió a despacharse. La causa del timeout, claims exactos, capacidad libre y estabilidad del polling siguen pendientes de la vista operativa de `pts/5`. La PR #40 está abierta y mergeable, sin reviews/comentarios ni checks reportados; `main` sigue sin protección ni rulesets. No está lista para merge protegido.
