# 32 · Route a REST request to a JSON response

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can a query parameter change which item the path selects?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/restapi
blood pkg fetch --frozen
blood check
blood test restapi
blood run restapi.main
```

### Program output

```text
200 {"id":7,"name":"lamp"}
```

### How it works

`http.parse_head` gives the target offset and the path length. Reading just those bytes excludes the query. This in-memory handler maps GET on one resource to a status and JSON body. The tests distinguish an unknown path from an unsupported method.

### Try it

Request `/items/8` in `main`. Predict the status and body before running it.

[← Previous](../healthcheck/README.md) · [Contents](../README.md) · [Next →](../wsframes/README.md)
