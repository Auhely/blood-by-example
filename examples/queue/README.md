# Which jobs are still pending?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 07/20

Jobs have increasing IDs, but the input arrives out of order. Every ID through 5 is already complete. What remains?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run queue.main
blood test queue
```

### Program output

```text
job 7
job 9
```

### How it works

`Vec.new<u64>()` creates an empty vector. `push` appends each matching ID to the end. The comparison excludes the cutoff itself. The output follows input order even if a larger ID arrives first.

### Try it

Use `[9u64, 7, 4]` with the same cutoff. Which job prints first?

[← Previous](../labels/README.md) · [Contents](../../README.md) · [Next →](../devices/README.md)
