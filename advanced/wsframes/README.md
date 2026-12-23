# 33 · Decode a WebSocket frame

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How do we tell an incomplete frame from one that exceeds a size limit?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/wsframes
blood pkg fetch --frozen
blood check
blood test wsframes
blood run wsframes.main
```

### Program output

```text
need more bytes
payload bytes: 2
```

### How it works

The HTTP package builds an unmasked server text frame. Its decoder sees a 16-byte payload limit and reports four possible outcomes. A partial header asks for more input. An oversized length can be rejected before the full payload arrives. This example covers framing only.

### Try it

Replace `b"hi"` with `b"hello"`. Which output line should stay unchanged?

[← Previous](../restapi/README.md) · [Contents](../README.md) · [Next →](../inventory/README.md)
