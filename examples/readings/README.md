# Can a sensor reading survive a JSON round trip?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 17/20

A sensor sends its name and an unsigned value. Predict the JSON and the line a person will read after decoding it.

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run readings.main
blood test readings
```

### Program output

```text
{"sensor":"room","value":23}
room = 23
```

### How it works

`@derive(std.Json)` generates JSON support for `Reading`. `encode` converts the struct to text. `decode<Reading>` expects the same shape. A valid JSON array still fails this check because the expected value is an object.

### Try it

Change `summary(data)` to `summary("[]")` in `main`. Why does only the second line change?

[← Previous](../pagesize/README.md) · [Contents](../../README.md) · [Next →](../clock/README.md)
