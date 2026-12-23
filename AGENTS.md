# Blood by Example

Start with [Blood for Agents](agents/README.md) or [the task catalog](agents/index.json). Match a task using `intent`, `intent_es` or `concepts`. Read the source and its tests before adapting the pattern.

## Working agreements

- 2026-12-22 · For machine-readable results append `--json` to `find` or `lesson`. Only claim a verified example when its `verified` field is true. Search returns catalog metadata without running tests. Keep stdout to a single JSON object on success and failure so tools can parse it.
- 2026-12-22 · Use stable folder names to keep shared links working. The two lesson indexes define reading order. English and Spanish share code, tests and output.
- 2026-12-22 · Keep `agents/index.json` in the same order as the English and Spanish indexes because the CLI uses those positions for lesson numbers. From the root, use `blood run agents/check.blood -- find race_ok` for local lookup and `blood run agents/check.blood -- lesson replicas` to check one package.
- 2026-12-22 · To reproduce reader results, use Blood 0.0.19 on your PATH. From the lesson's catalog `cwd`, run `blood check`, `BLOOD_NO_VERDICT_CACHE=1 blood test <package>` and `blood run <package>.main`. Compare stdout with both guides. From the repository root, run `blood test` for the introductory workspace.
- 2026-12-22 · To try challenges in isolation, copy `workspace.blood` and `examples/` to a temporary directory for the introductory course. Use synthetic inputs. Keep intentional failures out of the working examples.
- 2026-12-22 · To keep agent lookups accurate, update the catalog with any lesson changes and follow [the contribution guide](CONTRIBUTING.md). Report the version, commands, observed results and any untested assumptions.
- 2026-12-22 · For advanced lessons, enter the standalone directory indicated by `cwd`. Copy that directory without its build cache for isolated challenges. Review the manifest and fetch locked packages with `blood pkg fetch --frozen`. Use `blood run agents/check.blood -- advanced` from the root for a full catalog check of these packages.
- 2026-12-22 · Use Blood for repository tools so readers can work with the same toolchain as the lessons. Keep foreign code limited to examples that exercise a language boundary.
- 2026-12-22 · To test the verifier in isolation, use a fresh checkout with the bundled lesson data. As a reader, run `blood run agents/check.blood` from the root. As a contributor, run `blood test verifier` inside `agents/`, then change a guide output in a disposable copy and confirm the verifier reports the path and exits with a failure. Restore the guide before retrying.
- 2026-12-23 · Test native installation with only the executable in a clean [Linux container](docs/linux.md) or a disposable home on macOS so the developer's compiler and package cache cannot hide missing dependencies. Check `bfa all --json` separately from installation. For a [macOS distribution rehearsal](docs/macos-distribution.md), use a staged copy and keep local ad hoc results separate from Apple notarization.
