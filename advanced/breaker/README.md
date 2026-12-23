# 30 · Recover a circuit breaker

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Should a late success reopen traffic after two failures?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/breaker
blood check
blood test breaker
blood run breaker.main
```

### Program output

```text
Blocked: true
Recovered: true
```

### How it works

Two consecutive failures open the circuit. Late results leave it open. The caller signals the end of a cooldown with `cooldown` and runs one probe. A successful probe closes the circuit. A failed probe opens it again.

### Try it

Pass `false` to the probe in `main`. The recovered flag should change.

[← Previous](../bucket/README.md) · [Contents](../README.md) · [Next →](../healthcheck/README.md)
