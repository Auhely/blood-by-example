# 23 · Choose a logging policy

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can the same event be visible in one run and silent in another?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/auditlog
blood check
blood test auditlog
blood run auditlog.main
```

### Program output

```text
[app] started
```

### How it works

`started` depends on the `Logger` service. The `Console` layer adds a prefix and `Silent` returns an empty string. Keeping terminal output in `main` makes formatting testable without capturing stdout.

### Try it

Select `Silent` in `main`. Expect a blank line because the caller still writes a newline.

[← Previous](../pipeline/README.md) · [Contents](../README.md) · [Next →](../injection/README.md)
