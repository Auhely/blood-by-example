# Blood for Agents (BFA)

**English** · [Español](README.es.md)

[English lessons](../README.md) · [Lecciones en español](../README.es.md) · [Contributing](../CONTRIBUTING.md)

BFA is the task index for Blood by Example. Use this index to locate a tested pattern in Blood 0.0.22. Pick the smallest matching example, read its function and tests, then check the behavior in the target project. These are standalone teaching packages. Their internal functions are not a public API.

## Agent skill

The [bfa skill](../skills/bfa/SKILL.md) helps agents choose between searching, reading and verifying. It checks which commands the active installation supports. The skill is distributed separately from the executable.

From the root of a trusted checkout containing `skills/bfa`, run these commands to make it discoverable across your Codex projects. The link follows changes in that checkout.

```sh
mkdir -p "$HOME/.agents/skills"
dest="$HOME/.agents/skills/bfa"
if [ -d "$PWD/skills/bfa" ] && [ ! -e "$dest" ] && [ ! -L "$dest" ]; then
  ln -s "$PWD/skills/bfa" "$dest"
fi
```

Try “Use $bfa to explain when to choose race_ok over race without running the example.” To verify the example, try “Use $bfa to verify replicas and report how many tests passed.”

## Install the bfa command

### Linux · ARM64 and AMD64

Download `SHA256SUMS.txt` and the matching archive from [v0.4.0](https://github.com/Auhely/blood-by-example/releases/tag/v0.4.0) into an empty directory. Use `arm64` for `aarch64` or `amd64` for `x86_64` with x86-64-v3. The installer includes all 40 lessons. You need internet access, a writable home directory and the [Linux prerequisites](../docs/linux.md). Ubuntu 24.04 with Clang 19 is recommended.

```sh
arch=arm64  # or amd64
file="bfa-install-v0.4.0-linux-$arch.tar.gz"
grep -F "  $file" SHA256SUMS.txt | sha256sum -c - &&
  tar -xzf "$file" && ./bfa-install
export PATH="$HOME/.local/bin:$PATH"
bfa
bfa doctor
bfa lesson deadline
```

The installer looks for Blood 0.0.22 on your `PATH`, in BFA and in the standard Blood installation. If missing, it asks before downloading the [official release](https://github.com/anomalyco/blood/releases/tag/v0.0.22). Press `y` to accept. It checks the SHA-256 pinned in the [source](https://github.com/Auhely/blood-by-example/blob/v0.4.0/installer/bootstrap.blood) before extracting to `~/.local/share/bfa/toolchains/v0.0.22`. This copy is private to BFA. Other versions and shell settings stay intact.

For automation, use `./bfa-install --yes`. To remove the command and keep the data and compiler, use `./bfa-install --uninstall`. Run the installer again to update BFA. The installer is written in Blood and uses the system utilities `curl` and `tar`.

### From source · Apple Silicon and Linux

On macOS 15 or newer, use Xcode Command Line Tools and [Blood 0.0.22](https://github.com/anomalyco/blood/releases/tag/v0.0.22). BFA v0.4.0 ships for Mac as source. Download `blood-by-example-0.4.0.tar.gz` and `SHA256SUMS.txt` from the same release. In a fresh directory, verify the archive before extracting it.

```sh
grep -F '  blood-by-example-0.4.0.tar.gz' SHA256SUMS.txt | shasum -a 256 -c - &&
  tar -xzf blood-by-example-0.4.0.tar.gz && cd blood-by-example-0.4.0
```

With Blood 0.0.22 on your `PATH`, run the [Blood installer](../install.blood).

```sh
blood run install.blood
export PATH="$HOME/.local/bin:$PATH"
bfa
bfa --version
bfa find "first successful response"
bfa lesson replicas
bfa lesson replicas --json
```

If your terminal cannot find `bfa`, add `export PATH="$HOME/.local/bin:$PATH"` to your shell configuration and open a new terminal. The installer leaves shell settings and unrelated commands alone.

The installer runs `blood pkg fetch` in the new copy of each lesson with dependencies, followed by `blood pkg fetch --frozen`. It compares each `package.lock` byte for byte after both steps. If either step fails or changes the file, the previous installation stays active.

You can move the source checkout after installation. Result paths are relative to `~/.local/share/bfa/current`. To verify lessons, keep the Blood compiler at its original location. If you move the compiler or update the repository, rerun `blood run install.blood` to prepare a new copy and activate it once ready.

To remove the command, run `blood run install.blood -- --uninstall` from the repository. This removes the `~/.local/bin/bfa` link. Copies and build caches remain in `~/.local/share/bfa` for you to review before deleting them.

## Find and read lessons

If you use v0.2.0, install v0.4.0 using the steps above. From v0.3.0, run `bfa update` to upgrade both BFA and its private compiler.

```sh
bfa find "first server that responds correctly"
bfa find repilcas
bfa show 20
bfa show replicas --json
bfa update --check --json
```

When the original lookup finds nothing, BFA tries equivalent English and Spanish expressions. For a single typo, including an adjacent swap, the terminal suggests a correction only when it is unambiguous and finds a single lesson. `find --json` keeps its v1 format. Suggestions leave `results` empty.

To request a correction in JSON, run `bfa find --suggest repilcas --json`. Keep `--json` last. Check `ok` and `results` first. When there are no hits and a single correction identifies exactly one lesson, the extra `suggestion` field contains `{"query":"replicas","package":"replicas","lesson":20}`. It is `null` when the query has hits or no unique correction exists.

To compare concepts, try `bfa find --suggest "race vs race_ok" --json` or “What is the difference between race and race_ok in Blood?”. If there are no hits, BFA may suggest a query combining both concepts when it identifies exactly one lesson that lists them both. The original `results` stays empty until you retry.

For a compound task, try `bfa find --suggest "unique tags" --json`. When two complementary queries each identify one lesson, `related_queries` contains two objects with `query`, `package` and `lesson`. Here `trim` points to `labels` for splitting and cleaning fields, and `deduplication` points to `devices` for counting distinct values. `results` stays empty and `suggestion` is `null`. Read both packages with `show` and test the combined code in your project. The extra field appears only for recognized combinations.

Pass `query` as a single argument to `find` to retry, or pass `package` to `show` to read the example. A suggestion never runs or verifies code. Omitting `--suggest` also omits the field.

`show` accepts a number or package name and reads files without launching the compiler. Its JSON includes metadata in `lesson`, the full source with embedded tests in `code`, their names in `test_names`, and both guides in `guide_en` and `guide_es`. The `lesson.verified`, `lesson.tests` and `lesson.output` fields stay `null`. Run `lesson` to verify behavior.

### Update an installation

```sh
bfa update --check    # Check BFA and Blood without installing
bfa update            # Update BFA and its compatible Blood compiler
bfa update --blood    # Keep BFA and update only its private compiler
bfa update --rollback # Restore both offline
```

All four commands accept `--json`. The `current` and `latest` fields refer to BFA. `blood_current` and `blood_latest` report the active and proposed compiler. A checkout can check for updates. Use the active command in `~/.local/bin` to install or restore a build.

Running `update` or `update --blood` authorizes downloads without another prompt. BFA reads `bfa-blood.json` from the latest stable release or, with `--blood`, the installed tag. It selects only the compiler tested for that BFA version. A missing tag or manifest leaves the installation unchanged. Unpublished previews have no release tag.

BFA checks the manifest and source archive against GitHub SHA-256 digests. These come from the same service and provide no independent signature. When needed, BFA downloads Blood from the official repository, checks its digest and version and stores it under `~/.local/share/bfa/toolchains/`. The system compiler stays unchanged. A compiler-only update copies the CLI and lessons, applies the published catalog and lockfiles and verifies frozen dependencies before switching `current`. Keep the previous build and compiler for offline rollback. Both builds share the package cache.

## Diagnose your environment

```sh
bfa doctor
bfa doctor --json
```

Run [doctor](doctor.blood) before checking lessons or after switching machines. It checks your system and CPU architecture, validates the catalog and queries Blood, Clang and Git versions. The installed command uses the Blood compiler selected at installation. In a checkout, `./bfa doctor` uses Blood on your `PATH`.

`6/6 offline` means Blood validated all six lessons with locked dependencies against your local cache. For each one, BFA runs `blood pkg fetch --frozen --offline` on temporary copies of the manifest and lockfile. It never installs tools, downloads packages or runs lessons. For an empty cache, rerun the installer online. In a checkout, review the lockfile and run `blood pkg fetch` in each affected directory, then retry.

On Linux, `doctor` in 0.4.0 warns if `asm/errno.h` resolves under `/usr/lib/linux/uapi/` and the detected Blood version is older than 0.0.22 or unknown. Check native linking with `bfa lesson desktop`. Run `bfa all` to test all 40 lessons.

The diagnostic JSON is identical in both languages. Read `checks[].id`, `status` (`pass`, `warn`, `fail` or `skip`), `detail` and `hint`. The `dependencies` field contains `total`, `verified` and the names in `failed`, or is `null` when the cache could not be checked. Warnings allow exit 0. Failed checks return `ok: false` and exit 1. Invalid arguments return the usual usage error.

## Test changes in a development checkout

From the repository root, with Blood 0.0.22 on your `PATH`, build the CLI and look up a lesson.

```sh
(cd agents && blood build -o ../bfa)
./bfa --help
./bfa --version
./bfa doctor
./bfa find "first successful response"
./bfa lesson replicas
./bfa lesson replicas --json
```

Running `./bfa` opens help in English. Use `--lang es` for Spanish or `--lang en` for English. Supply the option once before or after the command and before `--json`. Search accepts either language regardless of the display language.

`find` shows the function, source path and next command. `lesson` accepts a name or number and displays the program's own output after checking the source, tests and both guides. Try `./bfa --lang es lesson deadline` to see Spanish labels alongside the original `0 ms -> ready` and `300 ms -> timeout` lines. The `examples`, `advanced` and `all` commands summarize totals. Only run examples from a trusted checkout.

The executable uses files in the checkout. Rebuild it after changing the CLI. `-V` prints the BFA version and, when the catalog is readable and valid, the live lesson and phrase counts and target Blood version. `-h` shows help. Search and verification share the original verifier's JSON. `--version --json` and `--help --json` include `bfa_version` and the informational fields `catalog` and `help`.

Help and version draw the Auhely mark with cell backgrounds to avoid gaps between lines. On supported terminals, coral highlights commands and light gray identifies paths and versions. Set `NO_COLOR=1` to use plain Unicode blocks. The text help footer includes the Auhely Labs credit and repository address.

Redirected output and JSON omit the mark and colors. Text errors go to `stderr`. With a trailing `--json`, errors go to `stdout`. The display language leaves search and verification JSON unchanged.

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

With `native_link_failed`, Blood could not link the native test and never ran it. On Linux, BFA tries a diagnostic build in a temporary directory without running the lesson. When Blood identifies a rejected system header, the message includes its path and target. Inspect `tests.refused` and `tests.executed`. The result keeps `verified: false` and `output: null`.

### Search the Blood guide in 0.4.0

```sh
bfa explain race_ok --json
bfa explain "first success" --json
```

`explain` calls `blood guide list --json` and reads each topic from the compiler matching the catalog. It searches each line for the literal phrase, ignoring case. Punctuation such as `?` and `.*` is literal. Use a specific phrase to keep the response short.

For an identifier, use `bfa explain --exact race --json`. A line containing only `race_ok` or `--trace` is excluded. When the same line also mentions `race`, BFA keeps the whole line and counts just the requested identifier in `occurrences`. Matching ignores case. Use literal search for phrases, dotted paths and punctuation.

- `blood_version` identifies the compiler and `topics_searched` counts the topics read. Each entry in `matches` preserves the topic, one-based line number, original text and number of non-overlapping occurrences. `--lang es` preserves Blood's original language.
- `lessons` includes each related catalog example once. With `--exact`, only whole identifiers in the package, function and concepts qualify. In literal mode, single words match whole terms in packages, functions, concepts, intents and aliases. Multiple words match as a literal phrase. Each lesson includes its path, full source in `code` and test names in `test_names`. Examples are never executed. `verified` stays `null`.
- Check `ok` first. The two lists are independent. A Spanish query can find examples even when `matches` is empty. If a guide fails, the command returns an error and discards partial results.

For `race_ok`, read the line from `concurrency` and the four tests in `replicas`. Run them with `bfa lesson replicas --json`.

### Smaller responses in 0.4.0

- `bfa show --code search --json` returns full source including tests, lesson number, package, Blood version and `verified: null`. Drop `--code` for both guides and separate test names.
- `bfa explain --brief --exact race --json` returns up to the first three matching lines and three package names in `packages`, in their original order. `omitted_matches` counts omitted lines regardless of occurrences per line. `omitted_lessons` counts omitted packages. Drop `--exact` for phrases or `--brief` for all matches and lesson code.

Both flags require JSON. Check help for availability on other versions. Neither runs the lessons.

### Agent summary in 0.4.0

`bfa all --summary --json` runs the same checks as `bfa all --json`. It returns one object without the `results` array or individual outputs. The full report keeps its existing format.

- `lessons` counts catalog entries (`total`), verified lessons (`verified`), failures (`failed`) and lessons that never started (`pending`). If catalog validation fails, `total` and `pending` are `null`.
- `tests` sums `executed`, `passed`, `failed`, `skipped` and `refused` across available reports. A lesson can fail after all its tests pass if the output differs from a guide.
- `first_failure` gives the first failed lesson's `lesson` number and `package`. It is `null` on success or if a failure occurs before any lesson starts. To investigate, pass the package as a separate argument to `bfa lesson <package> --json`.

## Look up a task

From the root, `find` searches the [JSON catalog](index.json) without running lessons or fetching their dependencies. Describe the task even if you don't know the function name.

```sh
blood run agents/check.blood -- find "How do I get the first successful response?" --json
blood run agents/check.blood -- find "cancel a slow request"
```

The first query finds `replicas.first_success` (20). Use it when the first server to reply might fail. The second finds `deadline.fetch` (26), which limits how long a request can take.

Search runs locally and ignores case and Spanish vowel accents. A complete multiword phrase in `aliases` takes priority over partial matches in the original fields. For example, “call a C function” finds `cbridge` even though the letter C appears in other lessons.

If the original fields yield no matches, `find` looks for whole words in those fields and the English and Spanish phrases. It skips common words such as “how” and “the”. It keeps unknown terms, so “first available mail server” will not suggest the replicas example. If a question yields no results, try a shorter concept.

You can also combine terms from the package, function, task and concepts.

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
