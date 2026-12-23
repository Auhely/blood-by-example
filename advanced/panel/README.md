# 36 · Render a terminal dashboard

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How many filled cells represent 95% in a ten-cell meter?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/panel
blood check
blood test panel
blood run panel.main
```

### Program output

```text
CPU [##........] 20%
CPU [######....] 60%
CPU [#########.] 95%
```

### How it works

Each cell represents ten full points. Integer division drops the remainder while the numeric label retains it. The demo renders three synthetic samples as static rows so the output also works in a log file.

### Try it

Replace 95 with 100 and compare the last cell.

[← Previous](../redisclient/README.md) · [Contents](../README.md) · [Next →](../desktop/README.md)
