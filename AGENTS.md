# Blood by Example

Start with [Blood for Agents](agents/README.md) or [the task catalog](agents/index.json). Match a task using `intent`, `intent_es` or `concepts`. Read the source and its tests before adapting the pattern.

## Working agreements

- 2026-12-22 · Use stable folder names to keep shared links working. The two lesson indexes define reading order. English and Spanish share code, tests and output.
- 2026-12-22 · To reproduce reader results, use Blood 0.0.19 on your PATH. From the lesson's catalog `cwd`, run `blood check`, `BLOOD_NO_VERDICT_CACHE=1 blood test <package>` and `blood run <package>.main`. Compare stdout with both guides. From the repository root, run `blood test` for the introductory workspace.
- 2026-12-22 · To try challenges in isolation, copy `workspace.blood` and `examples/` to a temporary directory for the introductory course. Use synthetic inputs. Keep intentional failures out of the working examples.
- 2026-12-22 · To keep agent lookups accurate, update the catalog with any lesson changes and follow [the contribution guide](CONTRIBUTING.md). Report the version, commands, observed results and any untested assumptions.
- 2026-12-22 · For advanced lessons, enter the standalone directory indicated by `cwd`. Copy that directory without its build cache for isolated challenges. Review the manifest and fetch locked packages with `blood pkg fetch --frozen`. Use `python3 agents/check.py advanced` from the root for a full catalog check of these packages.
