# 37 · Build a native desktop switch

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can the same state transition drive a window and a test?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

The first fetch downloads dependencies pinned in [package.lock](package.lock).

```sh
cd advanced/desktop
blood pkg fetch --frozen
blood check
blood test desktop
blood run desktop.main
```

### Program output

```text
Alerts enabled: true
```

### How it works

`draw` renders a switch. The message handler calls `toggle` on each click. `desktop.main` exercises that transition without opening a window, and `desktop.window` starts the native UI. Both paths use the same state.

### Open the window

With a graphical session and the native build tools, run this from the lesson directory. Toggle Alerts twice and close the window.

```sh
blood build desktop.window -o ./alerts-demo
./alerts-demo
```

### Try it

Call `toggle` twice in `main` and compare the output to the state after two clicks in the window.

[← Previous](../panel/README.md) · [Contents](../README.md) · [Next →](../wasmcalc/README.md)
