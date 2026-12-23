# Is 100 ms fast or slow?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 03/20

For this exercise we call a response fast if it takes less than 100 ms. Which side gets exactly 100?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run latency.main
blood test latency
```

### Program output

```text
99 ms -> fast
100 ms -> slow
101 ms -> slow
```

### How it works

`classify` takes an unsigned integer (`u64`). The `if` expression returns a string. At exactly 100 the condition `ms < 100` is false, so the result is `"slow"`. The `for` loop runs the same check just below, at and just above the threshold.

### Try it

Replace `<` with `<=`. Predict which test will fail, then run it. Restore `<` to return to the original rule.

[← Previous](../duration/README.md) · [Contents](../../README.md) · [Next →](../hours/README.md)
