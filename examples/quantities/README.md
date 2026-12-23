# Is an empty quantity the same as zero?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 14/20

A form accepts whole numbers. How can it give different feedback for a blank field and a word?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run quantities.main
blood test quantities
```

### Program output

```text
12 items
missing
invalid
```

### How it works

`quantity` trims spaces and signals `.Missing` for an empty string. `?? fail .Invalid` maps parsing failures, including overflow, to a single error. `explain` handles each variant with `catch`. A valid zero takes the success path.

### Try it

Replace `" 12 "` with `" 0 "`. Compare its output with that of the blank string.

[← Previous](../search/README.md) · [Contents](../../README.md) · [Next →](../percent/README.md)
