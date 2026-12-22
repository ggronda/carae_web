# EXN-288 · Estado del runner y relevo para operador

Snapshot de diagnóstico actualizado el 22-12-2026 a las 15:09 CET. Se inspeccionaron procesos y logs en solo lectura. No se modificó ni reinició el checkout de Symphony y no se liberó ningún claim.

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

1. En la terminal existente del runner (`pts/7`, PID BEAM 252800), capturar el snapshot actual de `running`, slots disponibles, sesión asociada y último polling/error. Los claims son memoria del `Orchestrator`; no buscar ni borrar filas de una base de datos no documentada. Confirmar el destino de la sesión iniciada a las 14:32:41 y el motivo del nuevo BEAM activo desde las 14:37:25.
2. Verificar que hay una sola instancia BEAM y contrastar cada worker actual con sesión, workspace, rama/HEAD, archivos y PR. Mantener el workspace de todo trabajo sin publicar.
3. No reencolar EXN-288 mientras su sesión actual siga activa. Reencolar otro issue solo después de comprobar que terminó tanto sesión como claim; restaurar un solo issue y observar un ciclo de 20 s y un despacho antes de continuar.
4. Diagnosticar por qué `WorkflowStore.settings` excedió el timeout y confirmar un ciclo de polling estable. No reiniciar ni editar la instancia en ejecución hasta identificar su mecanismo de supervisión y confirmar que las sesiones están preservadas.
5. Configurar y verificar las protecciones aprobadas para `main` antes de usar el flujo de merge protegido. Las PR #39, #35 y #41 son mantenimientos relacionados y siguen draft; #39 ya contiene una guía de recuperación. Integrar este snapshot en la guía común al coordinar esas PRs, preservando la auditoría de cada issue.

No se ejecutó ninguna mutación de estado, claim, proceso o PR. La causa del timeout, el destino de la sesión anterior, la capacidad libre actual y la estabilidad del polling quedan pendientes de la vista operativa del host. La PR #40 está abierta y mergeable, sin reviews/comentarios ni checks reportados; `main` sigue sin protección ni rulesets. No está lista para merge protegido.
