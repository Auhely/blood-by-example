# 40 · Check a double-booking invariant

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can two people hold the same seat in any reachable state?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/modelcheck
blood check
blood test modelcheck
blood run modelcheck.main
```

### Program output

```text
Guarded: 3 states
Unguarded: 4 states
```

### How it works

Two bits encode four states. Starting empty, try each claimant’s reserve or release action from every state reached so far. Stop at a fixed point or after four passes. State 3 means both hold the seat. The test checks it directly in both models. The conclusion applies only to these transitions and two claimants.

### Try it

Change `exclusive && state != 0` to `exclusive && state == 3`. Run the program and test. Find a two-step trace to the forbidden state, then restore the guard.

[← Previous](../cbridge/README.md) · [Contents](../README.md) · [Contribute](../../CONTRIBUTING.md)
