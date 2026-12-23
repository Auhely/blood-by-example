# 22 · Chain validation and pricing

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

What happens to the price calculation if the order exceeds ten units?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/pipeline
blood check
blood test pipeline
blood run pipeline.main
```

### Program output

```text
empty
20 credits
limit exceeded
```

### How it works

`validate` returns a `Result`. The `?` in `total` propagates either error before any multiplication. `main` matches each error so an empty basket and an oversized order receive different feedback.

### Try it

Replace 4 with 10 in the input. Check whether the maximum still costs 50 credits.

[← Previous](../hotkey/README.md) · [Contents](../README.md) · [Next →](../auditlog/README.md)
