# Has the parcel arrived?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 10/20

A delivery has zero stops left but the driver has yet to confirm it. Which state can express that distinction?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run states.main
blood test states
```

### Program output

```text
3 stops left
```

### How it works

Only `InTransit` carries a stop count. `match` extracts that number as `n` and handles the two other variants separately. Getting to zero stops and confirming delivery are distinct events.

### Try it

Replace `.InTransit(3)` with `.Delivered` in `main`. Why does this variant need no argument?

[← Previous](../tickets/README.md) · [Contents](../../README.md) · [Next →](../copy/README.md)
