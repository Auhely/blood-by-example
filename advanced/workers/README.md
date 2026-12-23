# 28 · Process a batch with a worker pool

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can workers finish in any order while the output stays aligned?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/workers
blood check
blood test workers
blood run workers.main
```

### Program output

```text
100
4
70
```

### How it works

`PoolTasks` supplies workers. `par_map` applies an independent clamp to each item and keeps the positions of the original slice. The runtime chooses the partitioning. A tiny batch illustrates the contract without benchmarking it.

### Try it

Try `[70u64, 4, 200]`. Where does the capped value appear?

[← Previous](../backoff/README.md) · [Contents](../README.md) · [Next →](../bucket/README.md)
