# 27 · Cap exponential retry delays

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

What prevents an endless retry schedule from doubling forever?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/backoff
blood check
blood test backoff
blood run backoff.main
```

### Program output

```text
retry 0 -> 50 ms
retry 1 -> 100 ms
retry 2 -> 200 ms
retry 3 -> 400 ms
retry 4 -> 400 ms
```

### How it works

The retry index starts at zero. Start at 50 ms and double until reaching 400 ms. Breaking at that cap bounds both the result and the work, even for retry 500. This function computes delays without sleeping.

### Try it

Extend the loop to `0..6u64`. Predict the last two delays.

[← Previous](../deadline/README.md) · [Contents](../README.md) · [Next →](../workers/README.md)
