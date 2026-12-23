# Can you test a file without touching the disk?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 16/20

An app reads its page size from a file. What should happen before the file exists and after a valid write?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run pagesize.main
blood test pagesize
```

### Program output

```text
Before: 10
After: 30
```

### How it works

`needs` declares that `setting` reads a filesystem. `provide` supplies an in-memory implementation. The first `??` uses an empty string if reading fails. The second chooses 10 if parsing fails. Each test starts with a fresh filesystem.

### Try it

Write `"oops"` in `main` instead of the number. Which fallback determines the final value?

[← Previous](../percent/README.md) · [Contents](../../README.md) · [Next →](../readings/README.md)
