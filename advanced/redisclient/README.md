# 35 · Inspect a Redis client request

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How does a four-letter command occupy fourteen bytes?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/redisclient
blood pkg fetch --frozen
blood check
blood test redisclient
blood run redisclient.main
```

### Program output

```text
PING request: 14 bytes
```

### How it works

The default run encodes a single PING as a RESP array. Length fields and line endings contribute ten bytes. Only an explicit port selects the live client, which sends PING to loopback and closes the connection.

### Optional loopback check

Use a disposable Redis instance on your own machine. In the lesson directory replace 16379 with its actual port. A healthy local instance replies `PONG`.

```sh
blood run redisclient.main -- 16379
```

### Try it

Change the encoder argument to `b"HELLO"` and run without a port. The frame grows by one byte. Run the test to see the original wire contract fail, then restore PING.

[← Previous](../inventory/README.md) · [Contents](../README.md) · [Next →](../panel/README.md)
