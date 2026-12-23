# What if the fastest server fails?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 20/20

The primary fails at 5 ms. The backup succeeds at 25 ms. Would you report a failure or wait for the backup?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run replicas.main
blood test replicas
```

### Program output

```text
Both OK:       race=primary  race_ok=primary
Fast failure:  race=error  race_ok=backup
Both failed:   race=error  race_ok=error
```

### How it works

`race` takes the first result, including an error. `race_ok` waits for the first success. If every request fails, it returns the first error. Both cancel remaining work once they have a result.

`provide` supplies a deterministic scheduler and a simulated clock. The delays are inputs to a simulation. No network request leaves your computer.

### Try it

Add a fourth call to `compare` with `(true, false)` and print its result. Predict both values, then check the test named `fast success and slow failure`.

[← Previous](../parallel/README.md) · [Contents](../../README.md) · [Suggest a lesson](../../CONTRIBUTING.md) · [Next →](../../advanced/hotkey/README.md)
