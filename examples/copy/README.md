# Can we keep the original draft?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 11/20

Publishing takes ownership of a draft. We also want a copy that we can read after publishing. When should we make it?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run copy.main
blood test copy
```

### Program output

```text
Published: First edition
Saved: First edition
```

### How it works

`publish(move draft)` transfers the string to the function. The caller can no longer use `draft` after that line. Calling `clone` first gives `saved` its own value. Here, publishing simply creates a string.

### Try it

Insert `draft.push("!")` between the clone and the call to `publish` in `main`. Which line gains the exclamation mark?

[← Previous](../states/README.md) · [Contents](../../README.md) · [Next →](../unread/README.md)
