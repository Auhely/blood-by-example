# 26 · Limit a request with a timeout

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

What happens when a simulated operation takes longer than 100 ms?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/deadline
blood check
blood test deadline
blood run deadline.main
```

### Program output

```text
0 ms -> ready
300 ms -> timeout
```

### How it works

`with_timeout` limits a cancellable sleep. The handler translates `Timeout` into a status and propagates other failures. The native demonstration uses `PoolTasks`. The test uses virtual time and deterministic scheduling in the VM. Keep those tests on the default engine.

### Try it

Change the 300 ms delay in `main` to zero. Both operations should finish in time.

[← Previous](../paging/README.md) · [Contents](../README.md) · [Next →](../backoff/README.md)
