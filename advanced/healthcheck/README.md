# 31 · Serve one local HTTP request

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can we test a server without leaving a port open afterwards?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/healthcheck
blood pkg fetch --frozen
blood check
blood test healthcheck
blood run healthcheck.main
```

### Program output

```text
HTTP/1.1 200 OK
```

### How it works

The operating system assigns a loopback port. One built-in client sends a GET and closes its write half. The server reads up to 4096 bytes, parses the request head and returns a response. Deferred cleanup closes the sockets. This exercise depends on that client protocol and handles a single exchange.

### Try it

Send HEAD instead of GET in `exchange`. The demonstration accepts only GET. Look for status 405.

[← Previous](../breaker/README.md) · [Contents](../README.md) · [Next →](../restapi/README.md)
