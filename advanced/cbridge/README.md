# 39 · Link Blood with C

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How does Blood call a symbol defined in a C file?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/cbridge
blood check
blood test cbridge
blood run cbridge.main
```

### Program output

```text
C returned 42
```

### How it works

The manifest lists [twice.c](twice.c) and the allowed symbol. The external service pairs `u32` with `uint32_t`. `provide` connects the declaration to the linked function. The tests exercise that same boundary. Unsigned arithmetic wraps at 32 bits in this C implementation.

### Try it

Pass 9 in `main` and leave the tests unchanged. Predict the C return value.

[← Previous](../wasmcalc/README.md) · [Contents](../README.md) · [Next →](../modelcheck/README.md)
