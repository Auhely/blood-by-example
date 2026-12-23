# Choosing a pattern · Cómo elegir un patrón

[English](README.md) · [Español](README.es.md) · [Catalog](index.json) · [Diagnostics](pitfalls.md)

Pick the row whose failure behavior fits the request. Elige según lo que deba ocurrir cuando algo falla.

| Goal · Objetivo | Start with · Función | Decision · Criterio |
| --- | --- | --- |
| First result · Primer resultado | [first_reply](../examples/replicas/main.blood) | `race` accepts an early failure. El primer error puede decidir el resultado. |
| First success · Primer éxito | [first_success](../examples/replicas/main.blood) | `race_ok` waits while success is possible. Prueba también el fallo de ambas réplicas. |
| Both results · Ambos resultados | [report](../examples/parallel/main.blood) | `all` keeps expression order on success. El orden de llegada puede ser distinto. |
| Optional value · Valor opcional | [first_free](../examples/search/main.blood) | `Option` distinguishes zero from absence. El puesto cero es válido. |
| Error categories · Clases de error | [quantity](../examples/quantities/main.blood) | Preserve missing vs. invalid input with `fails`. Usa `catch` para decidir qué mostrar. |
| Bounded value · Valor acotado | [label](../examples/percent/main.blood) | Validate before formatting. Comprueba 0, 100 y 101 con `Percent.check`. |
| File effects · Archivos | [setting](../examples/pagesize/main.blood) | Inject `MemFs` to isolate tests. Prueba archivos ausentes y contenido inválido por separado. |
| Time boundary · Límite de tiempo | [expired](../examples/clock/main.blood) | Freeze time with `Clock.Fixed`. Comprueba el instante exacto de vencimiento. |
| Keep a snapshot · Conservar una copia | [publish](../examples/copy/main.blood) | Clone before moving if needed. Copia solo si debes conservar el valor original. |
| Update the caller · Modificar el original | [take_count](../examples/unread/main.blood) | Use `mut` in the signature and call. Comprueba un segundo reinicio. |

## Combine two lessons · Combina dos lecciones

A settings reader may need to distinguish a missing file from malformed data. Start with [pagesize](../examples/pagesize/README.md) for the in-memory filesystem and [quantities](../examples/quantities/README.md) for typed errors. Return the default only on the agreed condition. Test missing, empty, malformed and valid zero separately.

Si una configuración debe distinguir entre archivo ausente y datos inválidos, combina [pagesize](../examples/pagesize/README.es.md) y [quantities](../examples/quantities/README.es.md). El primero usa un valor por defecto para varios fallos. Conserva la causa antes de decidir cuándo aplicar ese valor. Prueba por separado ausencia, campo vacío, contenido inválido y cero.

## Advanced choices · Decisiones avanzadas

Each source belongs to a standalone package. Para ejecutar cada ejemplo, entra primero en la carpeta que contiene el archivo.

| Goal · Objetivo | Start with · Función | Decision · Criterio |
| --- | --- | --- |
| Validate before computing · Validar antes de calcular | [pipeline.total](../advanced/pipeline/main.blood) | Propagate a typed `Result`. Conserva el error de la primera etapa. |
| Explore inputs · Explorar entradas | [paging.pages](../advanced/paging/main.blood) | Sample a numeric property. Conserva también los casos límite conocidos. |
| Check a finite state space · Verificar estados finitos | [modelcheck.explore](../advanced/modelcheck/main.blood) | Explore all states of a small model. Delimita qué transiciones incluye el modelo. |
| Bound a wait · Limitar una espera | [deadline.fetch](../advanced/deadline/main.blood) | Use a timeout for cancellable work. Distingue el tiempo virtual del reloj real. |
| Space out retries · Espaciar reintentos | [backoff.delay_ms](../advanced/backoff/main.blood) | Cap the delay. Decide por separado cuántas veces se reintenta. |
| Limit bursts · Limitar ráfagas | [bucket.allow](../advanced/bucket/main.blood) | Keep a token budget. Un solo llamador controla el estado del ejemplo. |
| Pause after failures · Pausar tras fallos | [breaker.step](../advanced/breaker/main.blood) | Gate recovery on a probe. Un éxito tardío no debe reabrir el tráfico. |
| Test an HTTP handler · Probar un manejador HTTP | [restapi.route](../advanced/restapi/main.blood) | Pass request bytes directly. Usa [healthcheck](../advanced/healthcheck/main.blood) para añadir sockets locales. |
| Cross a language boundary · Comunicar lenguajes | [cbridge.double](../advanced/cbridge/main.blood) | Import C with explicit symbols. Para llamar a Blood desde JavaScript, consulta [wasmcalc](../advanced/wasmcalc/main.blood). |
