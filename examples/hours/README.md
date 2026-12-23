# Can you walk in at closing time?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 04/20

A shop opens at 9 and closes at 17. Decide which of the four visits fall inside that window.

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run hours.main
blood test hours
```

### Program output

```text
8h -> closed
9h -> open
16h -> open
17h -> closed
```

### How it works

`&&` requires both comparisons to hold. The opening hour passes `>= 9`, while the closing hour fails `< 17`. This means two consecutive shifts can share a boundary without counting it twice.

### Try it

Try `[0u64, 10, 17, 23]` in `main`. Predict the one visit that lands inside the window.

[← Previous](../latency/README.md) · [Contents](../../README.md) · [Next →](../retries/README.md)
