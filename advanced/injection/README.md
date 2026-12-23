# 24 · Inject a stock provider

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How can we test the last item in stock without a database?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/injection
blood check
blood test injection
blood run injection.main
```

### Program output

```text
Warehouse: true
Sold out: false
```

### How it works

Both layers implement `Stock.available`. The rule in `can_ship` requires a positive quantity and enough inventory. Changing the provider at the boundary tests identical code against different stock levels.

### Try it

Ask the warehouse for four units. Compare the result with the sold-out provider.

[← Previous](../auditlog/README.md) · [Contents](../README.md) · [Next →](../paging/README.md)
