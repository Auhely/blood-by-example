# How many messages did we clear?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 12/20

The inbox should show zero unread messages after a reset. Can we still display how many were cleared?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run unread.main
blood test unread
```

### Program output

```text
Cleared 12, remaining 0
```

### How it works

`mut` appears on the parameter and at the call site. It lets the function change the caller’s counter. The function saves the old integer before writing zero, then returns the saved value.

### Try it

Start with `0u64` instead of `12u64`. Predict both numbers before running it.

[← Previous](../copy/README.md) · [Contents](../../README.md) · [Next →](../search/README.md)
