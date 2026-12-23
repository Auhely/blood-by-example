# Who gets the greeting?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 01/20

The code mentions Barranquilla, Daniel and Ana. Which names will you see when you run it?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run hello.main
blood test hello
```

### Program output

```text
Hello, Barranquilla!
```

### How it works

`main` calls `greet` with `"Barranquilla"`. Inside `greet`, `${name}` inserts the argument into a string. The last expression is the return value.

`main` declares the output service with `needs` and the possible error with `fails`. The `?` after `write_out` passes that error to the caller. Daniel and Ana appear only in the test.

### Try it

Change only `"Barranquilla"` in `main` to your city. Run both commands again. The greeting should change and the test should still pass. Why?

[Contents](../../README.md) · [Next →](../duration/README.md)
