# 25 · Test a pagination property

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

How do you know a page count is both sufficient and minimal?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/paging
blood check
blood test paging
blood run paging.main
```

### Program output

```text
0 rows -> 0 pages
25 rows -> 1 pages
26 rows -> 2 pages
```

### How it works

`std.Tape` generates bounded row counts from a seed. The first assertion proves capacity for each sampled input. The second checks that removing the last page would drop rows. The zero case avoids unsigned subtraction. Boundaries have their own test.

### Try it

Replace 26 with 51 in `main`, then run `blood test --seeds 32`. Generated cases sample the input space.

[← Previous](../injection/README.md) · [Contents](../README.md) · [Next →](../deadline/README.md)
