# 21 · Build a one-slot generic cache

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Does a cached `false` mean a miss?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/hotkey
blood check
blood test hotkey
blood run hotkey.main
```

### Program output

```text
7 -> hit 42
8 -> miss
```

### How it works

`Cache<T>` stores a single key and value. The `Copy` bound lets `lookup` return a value through a shared borrow. A matching key yields `Some`, even when its value is `false`. A different key yields `None`.

### Try it

Reverse the keys in `main`. Predict the first line and confirm that searching leaves the entry intact.

[← Previous](../../examples/replicas/README.md) · [Contents](../README.md) · [Next →](../pipeline/README.md)
