# Blood for Agents (BFA)

**English** · [Español](README.es.md)

[English lessons](../README.md) · [Lecciones en español](../README.es.md) · [Contributing](../CONTRIBUTING.md)

BFA is the task index for Blood by Example. Use this index to locate a tested pattern in Blood 0.0.19. Pick the smallest matching example, read its function and tests, then check the behavior in the target project. These are standalone teaching packages. Their internal functions are not a public API.

## Two tracks, one catalog

[Lessons 01–20](../README.md) run from the root. [Lessons 21–40](../advanced/README.md) have separate package directories. Each catalog entry names its working directory. Read `package.blood` before building a package with native code. For packages with a lockfile, run `blood pkg fetch --frozen` there first.

Try [deadline](../advanced/deadline/main.blood) for a timeout, [inventory](../advanced/inventory/main.blood) for in-memory SQLite or [modelcheck](../advanced/modelcheck/main.blood) for a finite-state invariant.

## Verify the catalog

Run the [Blood verifier](check.blood) from the root of a trusted checkout. The first command runs both tracks. The other two select one track each.

```sh
blood run agents/check.blood
blood run agents/check.blood -- examples
blood run agents/check.blood -- advanced
```

The verifier checks the catalog against both directories before running the selected packages. It fetches locked dependencies, checks function names, runs tests without cached verdicts and compares each program’s output with both guides. A mismatch stops the run with a nonzero exit code. The optional window, live Redis connection and Wasm build are separate exercises.

## JSON for agents

Append `--json` to the command from the repository root. The first command searches the local catalog. The second tests the lesson and checks its output against both guides.

```sh
blood run agents/check.blood -- find race_ok --json
blood run agents/check.blood -- lesson replicas --json
```

The CLI writes one JSON object to `stdout`. Read `schema_version` (1), `command`, `ok`, `blood_version` (the catalog version of Blood), `results` and `error`. Each result includes the lesson number, package, function, source path, working directory, concepts and task in both languages.

| Result | Meaning |
| --- | --- |
| `verified: null` | Search did not run the lesson. Both `tests` and `output` are `null`. |
| `verified: true` | The symbol was found, tests passed and the output matched both guides. |
| `verified: false` | A verification step failed. The CLI preserves any available `tests` and `output` data. |

Check for a nonempty result list before reading `results[0].package`. Pass that name to `lesson` as a separate argument. A search with no matches returns `ok: true` and `results: []`. To verify the whole catalog or a track, use `all`, `examples` or `advanced` with `--json`. Verification stops at the first failure.

The exit code is 0 on success and 1 when the verifier detects an error. On failure, inspect `error.code`, `error.message` and `error.failed_tests` (names Blood reported as failed). For example, `tests_failed` identifies a test problem and `guide_mismatch` identifies a discrepancy in a guide. If the compiler cannot start the CLI, check `stderr`.

## Look up a task

From the root, `find` searches the [JSON catalog](index.json) without running lessons or fetching their dependencies. Every search term must appear in the package name, function, either task description or a concept. Terms can match different fields. Search ignores case and Spanish vowel accents.

```sh
blood run agents/check.blood -- find first success
```

Try `race_ok` or `first_success` as well. Results follow lesson order. A query with no matches returns `No matches / Sin resultados`.

```text
20  replicas.first_success  ·  First success  /  Primera respuesta válida
    examples/replicas/main.blood
    EN  examples/replicas/README.md    ES  examples/replicas/README.es.md
    blood run agents/check.blood -- lesson replicas
```

To check just this package, copy the last command or use `blood run agents/check.blood -- lesson 20`. The verifier checks the full catalog structure before running the selected package. An unknown name or number returns an error. For automation, read `examples` directly from the JSON and use stable package names.

Match `intent` or `intent_es` for a goal and `concepts` for exact terms. Paths in `source` and `cwd` are relative to the repository root. Inspect `function` in the source. Run `verify` and `run` from `cwd` after reviewing the commands. If nothing matches, say what is missing and check `blood guide` before proposing new code.

[Choose a pattern](patterns.md) · [Diagnose a failure](pitfalls.md) · [Repository instructions](../AGENTS.md)

## Introductory patterns · Patrones iniciales

| Task · Tarea | Source and symbol | Check before adapting |
| --- | --- | --- |
| First success · Primera respuesta válida | [replicas.first_success](../examples/replicas/main.blood) | `race_ok` can recover from a fast failure. Both requests can fail. |
| Wait for both · Esperar ambas tareas | [parallel.report](../examples/parallel/main.blood) | `all` returns results in expression order, even when the second job finishes first. |
| Test a deadline · Probar un vencimiento | [clock.expired](../examples/clock/main.blood) | With `Clock.Fixed`, equality counts as expired. |
| Replace disk I/O · Simular archivos | [pagesize.setting](../examples/pagesize/main.blood) | `MemFs` isolates the test. Missing and malformed settings both fall back to 10. |
| Decode JSON · Leer JSON | [readings.summary](../examples/readings/main.blood) | A valid array has the wrong shape for a reading. |
| Detect missing input · Distinguir campos vacíos | [quantities.quantity](../examples/quantities/main.blood) | Zero is valid. Empty input and integer overflow raise different errors. |
| Restrict a number · Acotar un número | [percent.label](../examples/percent/main.blood) | `Percent.check` accepts 100 and rejects 101. |
| Find an available slot · Buscar un puesto libre | [search.first_free](../examples/search/main.blood) | `.Some(0)` is distinct from `.None`. |
| Deduplicate IDs · Contar equipos únicos | [devices.count_devices](../examples/devices/main.blood) | Repeated IDs do not increase the map size. |
| Filter in order · Filtrar en orden | [queue.pending](../examples/queue/main.blood) | Jobs can arrive out of order. The cutoff is exclusive. |
| Skip empty fields · Omitir campos vacíos | [labels.count_labels](../examples/labels/main.blood) | Only simple comma-separated labels are supported. |
| Stop on success · Detener reintentos | [retries.attempts](../examples/retries/main.blood) | The successful attempt counts. This loop reads simulated outcomes. |
| Mutate a counter · Reiniciar un contador | [unread.take_count](../examples/unread/main.blood) | A second reset returns zero. |
| Keep a snapshot · Conservar una copia | [copy.publish](../examples/copy/main.blood) | Clone before moving the original string. |
| Model states · Representar estados | [states.describe](../examples/states/main.blood) | Zero stops left does not confirm delivery. |
| Choose a default · Aplicar un valor por defecto | [tickets.priority](../examples/tickets/main.blood) | The struct supplies `false` when urgency is omitted. |
| Check a time window · Validar un horario | [hours.is_open](../examples/hours/main.blood) | Include the opening hour and exclude the closing hour. |
| Test a threshold · Probar un umbral | [latency.classify](../examples/latency/main.blood) | Exactly 100 ms belongs to the slow group in this exercise. |
| Split a duration · Convertir segundos | [duration.split_time](../examples/duration/main.blood) | A whole minute leaves zero seconds. |
| Format a greeting · Formatear un saludo | [hello.greet](../examples/hello/main.blood) | The function returns text. The entry point writes it. |

## Worked request · Ejemplo de consulta

> The primary fails in 5 ms and the backup succeeds in 25 ms. How do I keep the successful response?
>
> El principal falla en 5 ms y el respaldo responde bien en 25 ms. ¿Cómo conservo la respuesta válida?

From the repository root, inspect and run the smallest matching package.

```sh
blood --version
blood map --sig 'replicas.*'
blood test replicas
blood run replicas.main
```

Look for `Fast failure:  race=error  race_ok=backup`. Compare `first_reply` and `first_success`. Their only policy difference is the choice of `race` or `race_ok`. The test uses a simulated clock and synthetic results. It cannot tell you about actual network latency.

When adapting the pattern, include a test where both providers fail. If the request also requires a deadline, consult `blood guide concurrency`. The example itself sets no timeout.

## Verify a change · Comprobar un cambio

- Read the package's `main.blood` and the guide in the reader's language. Use `blood map --sig` to confirm unfamiliar signatures.
- Run the targeted test and entry point, replacing `replicas` in the commands above. Compare output with both guides if you edit the lesson.
- Run `blood check` and `BLOOD_NO_VERDICT_CACHE=1 blood test` to verify the introductory workspace. Run each standalone package separately.
- Report the source path, command, observed result and any remaining assumption. Label untested suggestions explicitly.
