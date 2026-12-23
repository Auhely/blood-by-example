# Reproducing failures · Cómo reproducir fallos

[English](README.md) · [Español](README.es.md) · [Patterns](patterns.md)

Reproduced with Blood 0.0.19. Try one edit at a time in a temporary copy, then restore the original. Reproduce cada cambio por separado en una copia temporal y restaura el original antes de continuar.

## Compiler diagnostics · Diagnósticos de compilación

Run `blood check` at the repository root after each edit. Ejecuta `blood check` desde la raíz después de cada cambio.

| Diagnostic | Reproduce · Reproducción | Repair · Solución |
| --- | --- | --- |
| `use_after_move` | In [copy](../examples/copy/main.blood), add `let late = draft.clone()` after `publish(move draft)`. | Use the earlier snapshot. Usa la copia guardada antes de mover el valor. |
| `moved_read_param` | In [parallel](../examples/parallel/main.blood), return `name` instead of `name.clone()` from `job`. | The argument is borrowed. Devuelve una copia si necesitas un resultado propio. |
| `service_wiring` | Remove `needs { std.sys.Fs }` from [setting](../examples/pagesize/main.blood). | Declare the required service. Aporta `MemFs` desde la prueba y declara `needs` en la función. |
| `unsupported_pattern` | In [quantities](../examples/quantities/main.blood), use `.Missing` in the `catch` arm. | Qualify the error variant. Escribe `InputError.Missing` en esa rama. |

## Code that compiles · Fallos que sí compilan

- **Boundary · Límite** — In [latency](../examples/latency/main.blood), change `ms < 100` to `ms <= 100`. Run `blood test latency`. Only the test at 100 ms fails. El requisito incluye 100 en el grupo lento. Restaura `<`.
- **Early failure · Fallo temprano** — In [replicas](../examples/replicas/main.blood), replace `race_ok` with `race` inside `first_success`. Run `blood test replicas`. The fast failure now wins. Restaura `race_ok` y comprueba el caso en que solo responde el respaldo.

## Test selection · Selección de pruebas

An ambiguous name or zero selected tests cannot establish success. Use the exact package in [index.json](index.json) and check the executed count. Si necesitas repetir sin caché, usa `BLOOD_NO_VERDICT_CACHE=1 blood test replicas`.

## Advanced tooling · Herramientas avanzadas

- **Virtual time** — [deadline](../advanced/deadline/main.blood) uses `Tasks.Deterministic` and `SimClock` for the VM test. Forcing `--engine native` can refuse the test. La demo nativa usa `PoolTasks` para ejercer la espera real. Comprueba tanto el resultado como la prueba.
- **Seed selection** — From `advanced/paging`, run `blood test --seeds 32`. Check for `pass cases=32`. La prueba sin semilla se omite al usar esa opción. Ejecuta también `blood test paging`.
- **Wasm linking** — If the linker reports an incompatible LLVM attribute, compare the producer and reader versions. El ejemplo [wasmcalc](../advanced/wasmcalc/README.es.md) usa `--dev`. Una compilación de desarrollo correcta no verifica el enlace de producción.
