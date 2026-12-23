# Does a deadline expire exactly on time?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 18/20

The clock reads zero. Compare a deadline of zero with a deadline one tick later.

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run clock.main
blood test clock
```

### Program output

```text
0 -> expired
1 -> active
```

### How it works

`expired` asks for a clock through `needs`. `provide` selects `Clock.Fixed`, which returns zero here. The `>=` comparison includes equality. Repeating the test tomorrow gives the same answer.

### Try it

Add 2 as a third deadline. Which two deadlines share a status?

[← Previous](../readings/README.md) · [Contents](../../README.md) · [Next →](../parallel/README.md)
