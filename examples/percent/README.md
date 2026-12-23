# What should happen at 101 percent?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 15/20

A progress indicator accepts values from 0 through 100. How can we check the limit without silently changing an input?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run percent.main
blood test percent
```

### Program output

```text
0%
100%
out of range
```

### How it works

`Percent` restricts an unsigned `u64` with `where self <= 100`. The unsigned base type already excludes negative numbers. `Percent.check` returns an option. Only the successful branch formats the input as a percentage.

### Try it

Replace 101 with 99 in `main`. Which branch will run for all three values?

[← Previous](../quantities/README.md) · [Contents](../../README.md) · [Next →](../pagesize/README.md)
