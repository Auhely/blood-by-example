# When should we stop retrying?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 05/20

A queue holds four simulated outcomes. The third attempt succeeds. Does the fourth count?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run retries.main
blood test retries
```

### Program output

```text
Attempts: 3
```

### How it works

`count` starts at zero and increases before the condition, so it includes the successful attempt. `break` leaves the loop immediately. An empty sequence never enters the loop and returns zero.

### Try it

Change the first result in `main` to `true`. How many results go unread?

[← Previous](../hours/README.md) · [Contents](../../README.md) · [Next →](../labels/README.md)
