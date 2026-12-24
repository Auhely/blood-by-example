# Blood by Example avanzado · 21–40

[English](README.md) · **Español** · [Primeras 20 lecciones](../README.es.md) · [Blood for Agents](../agents/README.es.md)

Cada lección es un paquete independiente de Blood 0.0.22. Empieza cada guía en la raíz del repositorio y ejecuta las pruebas dentro del paquete elegido. El workspace de la raíz solo ejecuta las lecciones 01–20.

Las lecciones 31–35 y 37 usan paquetes del repositorio oficial de Blood con versiones fijadas. La primera descarga requiere red. La lección 31 usa conexiones locales. Redis, la ventana de escritorio y WebAssembly tienen pasos adicionales. El ejemplo de C requiere un compilador de C. Probado en macOS arm64.

## Tipos, servicios y pruebas

| # | Tarea | Conceptos |
| --- | --- | --- |
| 21 | [Crear una caché genérica de una entrada](hotkey/README.es.md) | `generic` · `Cache` · `Copy` · `Option` |
| 22 | [Encadenar validación y cálculo de precios](pipeline/README.es.md) | `Result` · `propagation` · `validation` |
| 23 | [Elegir cómo registrar eventos](auditlog/README.es.md) | `service` · `layer` · `Logger` · `provide` |
| 24 | [Inyectar un proveedor de existencias](injection/README.es.md) | `injection` · `Stock` · `provide` · `service` |
| 25 | [Probar una propiedad de paginación](paging/README.es.md) | `property` · `testing` · `Tape` · `seed` · `pagination` |

## Planificación y tolerancia a fallos

| # | Tarea | Conceptos |
| --- | --- | --- |
| 26 | [Poner un límite de tiempo a una solicitud](deadline/README.es.md) | `with_timeout` · `cancellation` · `PoolTasks` · `SimClock` |
| 27 | [Limitar la espera entre reintentos](backoff/README.es.md) | `retry` · `exponential` · `backoff` · `cap` |
| 28 | [Procesar un lote con un grupo de trabajadores](workers/README.es.md) | `par_map` · `PoolTasks` · `workers` · `concurrency` |
| 29 | [Limitar ráfagas con un cubo de fichas](bucket/README.es.md) | `rate-limit` · `token-bucket` · `mut` |
| 30 | [Recuperar un circuito tras varios fallos](breaker/README.es.md) | `circuit-breaker` · `enum` · `recovery` |

## Protocolos de red y datos

| # | Tarea | Conceptos |
| --- | --- | --- |
| 31 | [Servir una petición HTTP local](healthcheck/README.es.md) | `HTTP` · `server` · `localhost` · `TCP` · `GET` |
| 32 | [Responder a una ruta REST con JSON](restapi/README.es.md) | `HTTP` · `REST` · `routes` · `JSON` |
| 33 | [Decodificar una trama WebSocket](wsframes/README.es.md) | `WebSocket` · `frame` · `streaming` · `limit` |
| 34 | [Consultar inventario en SQLite en memoria](inventory/README.es.md) | `SQLite` · `bsqlite` · `SQL` · `MemFs` |
| 35 | [Inspeccionar una petición de Redis](redisclient/README.es.md) | `Redis` · `RESP` · `client` · `PING` |

## Interfaces, interoperabilidad y verificación

| # | Tarea | Conceptos |
| --- | --- | --- |
| 36 | [Dibujar un panel de terminal](panel/README.es.md) | `terminal` · `dashboard` · `ASCII` · `rendering` |
| 37 | [Crear un interruptor de escritorio nativo](desktop/README.es.md) | `native` · `ui.app` · `switch` · `state` |
| 38 | [Llamar a una función de Blood desde WebAssembly](wasmcalc/README.es.md) | `WebAssembly` · `wasm32` · `export` · `Node` |
| 39 | [Enlazar Blood con C](cbridge/README.es.md) | `C` · `FFI` · `extern` · `service` · `ABI` |
| 40 | [Verificar una regla contra la doble reserva](modelcheck/README.es.md) | `model-checking` · `state-space` · `invariant` |
