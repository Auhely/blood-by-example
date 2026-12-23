# Which labels are blank?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 06/20

Someone pasted a comma-separated list with extra spaces and adjacent commas. How many usable labels are there?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run labels.main
blood test labels
```

### Program output

```text
3 labels
```

### How it works

`split` produces fields and `trim` removes surrounding whitespace. `continue` skips the counter for a blank field. The loop counts repeats. This simple rule assumes labels cannot contain commas, so quoted CSV needs a real CSV parser.

### Try it

Replace the input with `"red,,red, "`. Does repeating a label change the count?

[← Previous](../retries/README.md) · [Contents](../../README.md) · [Next →](../queue/README.md)
