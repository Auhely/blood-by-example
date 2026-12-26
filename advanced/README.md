# Advanced Blood by Example · 21–40

**English** · [Español](README.es.md) · [First 20 lessons](../README.md) · [Blood for Agents](../agents/README.md)

Each lesson is an independent Blood 0.0.23 package. Start at the repository root for each guide. Choose a package and run its commands inside that directory. The root workspace runs lessons 01–20 only.

Lessons 31–35 and 37 use locked packages from the official Blood repository. The first fetch needs network access. Lesson 31 uses loopback. Redis, the desktop window and WebAssembly have extra steps. The C example needs a C compiler. Tested on macOS arm64.

## Types, services and tests

| # | Task | Concepts |
| --- | --- | --- |
| 21 | [Build a one-slot generic cache](hotkey/README.md) | `generic` · `Cache` · `Copy` · `Option` |
| 22 | [Chain validation and pricing](pipeline/README.md) | `Result` · `propagation` · `validation` |
| 23 | [Choose a logging policy](auditlog/README.md) | `service` · `layer` · `Logger` · `provide` |
| 24 | [Inject a stock provider](injection/README.md) | `injection` · `Stock` · `provide` · `service` |
| 25 | [Test a pagination property](paging/README.md) | `property` · `testing` · `Tape` · `seed` · `pagination` |

## Scheduling and resilience

| # | Task | Concepts |
| --- | --- | --- |
| 26 | [Limit a request with a timeout](deadline/README.md) | `with_timeout` · `cancellation` · `PoolTasks` · `SimClock` |
| 27 | [Cap exponential retry delays](backoff/README.md) | `retry` · `exponential` · `backoff` · `cap` |
| 28 | [Process a batch with a worker pool](workers/README.md) | `par_map` · `PoolTasks` · `workers` · `concurrency` |
| 29 | [Limit bursts with a token bucket](bucket/README.md) | `rate-limit` · `token-bucket` · `mut` |
| 30 | [Recover a circuit breaker](breaker/README.md) | `circuit-breaker` · `enum` · `recovery` |

## Network protocols and data

| # | Task | Concepts |
| --- | --- | --- |
| 31 | [Serve one local HTTP request](healthcheck/README.md) | `HTTP` · `server` · `localhost` · `TCP` · `GET` |
| 32 | [Route a REST request to a JSON response](restapi/README.md) | `HTTP` · `REST` · `routes` · `JSON` |
| 33 | [Decode a WebSocket frame](wsframes/README.md) | `WebSocket` · `frame` · `streaming` · `limit` |
| 34 | [Query SQLite inventory in memory](inventory/README.md) | `SQLite` · `bsqlite` · `SQL` · `MemFs` |
| 35 | [Inspect a Redis client request](redisclient/README.md) | `Redis` · `RESP` · `client` · `PING` |

## Interfaces, interoperability and verification

| # | Task | Concepts |
| --- | --- | --- |
| 36 | [Render a terminal dashboard](panel/README.md) | `terminal` · `dashboard` · `ASCII` · `rendering` |
| 37 | [Build a native desktop switch](desktop/README.md) | `native` · `ui.app` · `switch` · `state` |
| 38 | [Call a Blood function from WebAssembly](wasmcalc/README.md) | `WebAssembly` · `wasm32` · `export` · `Node` |
| 39 | [Link Blood with C](cbridge/README.md) | `C` · `FFI` · `extern` · `service` · `ABI` |
| 40 | [Check a double-booking invariant](modelcheck/README.md) | `model-checking` · `state-space` · `invariant` |
