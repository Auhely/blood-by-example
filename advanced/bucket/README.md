# 29 · Limit bursts with a token bucket

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Which request loses when three arrive at once?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/bucket
blood check
blood test bucket
blood run bucket.main
```

### Program output

```text
t=0 allowed=true
t=0 allowed=true
t=0 allowed=false
t=1 allowed=true
```

### How it works

The bucket starts with two tokens and earns one each whole second up to capacity. A successful request consumes one. A stale timestamp is rejected before mutation. One caller owns this state.

### Try it

Append a zero after the last timestamp in the demo. Confirm that time moving backwards grants no token.

[← Previous](../workers/README.md) · [Contents](../README.md) · [Next →](../breaker/README.md)
