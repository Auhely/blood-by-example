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
