# How long is 125 seconds?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 02/20

An audio player needs minutes and leftover seconds. What should it show for a 125-second clip?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run duration.main
blood test duration
```

### Program output

```text
2 min 5 s
```

### How it works

Both operands are integers. `seconds / 60` counts whole minutes and `seconds % 60` gives the remainder. The function returns both values as a tuple. The `let` pattern gives each position a name.

### Try it

Change `split_time(125)` to `split_time(120)`. Which part becomes zero?

[← Previous](../hello/README.md) · [Contents](../../README.md) · [Next →](../latency/README.md)
