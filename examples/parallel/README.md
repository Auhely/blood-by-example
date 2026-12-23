# Which result comes first when we need both?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 19/20

The price list is ready after 5 simulated milliseconds. The catalog takes 30. Which one appears first in the report?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run parallel.main
blood test parallel
```

### Program output

```text
catalog + prices
```

### How it works

`all` starts both jobs and waits for both successes. The result tuple follows the order of the expressions. The catalog occupies the first slot even though it finishes later. The deterministic scheduler and simulated clock make the experiment repeatable.

### Try it

Change the catalog delay from 30 to 1. Does the order of the report change?

[← Previous](../clock/README.md) · [Contents](../../README.md) · [Next →](../replicas/README.md)
