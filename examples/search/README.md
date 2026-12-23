# Is slot zero free or missing?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 13/20

Each `true` marks a busy slot. Slot numbers start at zero. What could the function return when all slots are busy?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run search.main
blood test search
```

### Program output

```text
slot 0
```

### How it works

The loop stops at the first free slot and wraps its index in `.Some`. After the loop, `.None` means there was no match. `match` makes the caller handle both possibilities, keeping zero available as an index.

### Try it

Set every entry in `main` to `true`. What replaces `slot 0`?

[← Previous](../unread/README.md) · [Contents](../../README.md) · [Next →](../quantities/README.md)
