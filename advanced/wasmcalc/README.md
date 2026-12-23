# 38 · Call a Blood function from WebAssembly

**English** · [Español](README.es.md) · [Advanced lessons](../README.md)

Can the same calculation run in a native program and in Node?

Read [the program](main.blood) and [the manifest](package.blood). Predict the output, then start from the repository root.

```sh
cd advanced/wasmcalc
blood check
blood test wasmcalc
blood run wasmcalc.main
```

### Program output

```text
Whole minutes: 2
```

### How it works

`@export` exposes `minutes` under a stable name. The native entry point prints its result. The WebAssembly build exports the arithmetic function, and the JavaScript check calls it with inputs on both sides of a minute boundary.

### Execute the export

From this directory, use Node.js and `wasm-ld` on your PATH or set `BLOOD_WASM_LD` to its path. [check.mjs](check.mjs) exercises three inputs. The development build worked with LLD 19. The release build needs a linker compatible with the compiler’s ThinLTO output.

```sh
blood build wasmcalc --dev --target wasm32-unknown-unknown --emit cdylib -o minutes.wasm
node check.mjs
```

```text
125 seconds -> 2 whole minutes
```

### Try it

Try 179 seconds in the native `main`. Why does the result stay the same as for 125?

[← Previous](../desktop/README.md) · [Contents](../README.md) · [Next →](../cbridge/README.md)
