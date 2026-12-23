# 34 · Query SQLite inventory in memory

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Do three products imply three available products?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/inventory
blood pkg fetch --frozen
blood check
blood test inventory
blood run inventory.main
```

### Program output

```text
In stock: 2
```

### How it works

`bsqlite` creates an empty SQLite database in memory. The SQL condition `qty > 0` selects matching rows. Counting those rows measures available product IDs, not the sum of their quantities. The deferred close releases the database.

### Try it

Change `(1, 0)` to `(1, 2)`. Run the program, then explain why the original test now expects a different count. Restore the fixture.

[← Previous](../wsframes/README.md) · [Contents](../README.md) · [Next →](../redisclient/README.md)
