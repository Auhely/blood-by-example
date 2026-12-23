# 38 · Llamar a una función de Blood desde WebAssembly

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Puede ejecutarse el mismo cálculo en un programa nativo y en Node?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/wasmcalc
blood check
blood test wasmcalc
blood run wasmcalc.main
```

### Salida del programa

```text
Whole minutes: 2
```

### Cómo funciona

`@export` expone `minutes` con un nombre estable. La entrada nativa imprime el resultado. La compilación WebAssembly exporta la función aritmética y la prueba en JavaScript la invoca con valores a ambos lados del límite de un minuto.

### Ejecuta la función exportada

Desde esta carpeta, usa Node.js y asegúrate de que `wasm-ld` esté en el PATH o indica su ruta en `BLOOD_WASM_LD`. [check.mjs](check.mjs) comprueba los resultados para 59, 60 y 125 segundos.

```sh
blood build wasmcalc --dev --target wasm32-unknown-unknown --emit cdylib -o minutes.wasm
node check.mjs
```

```text
125 seconds -> 2 whole minutes
```

Para compilar en modo de producción, sustituye `--dev` por `--release` y vuelve a ejecutar `node check.mjs`. Probamos `--dev` con LLD 19.1.7 y `--release` con LLD 22.1.8. Si LLD 19 falla al leer la salida ThinLTO de Blood, cambia al enlazador más reciente.

### Pruébalo

Prueba 179 segundos en el `main` nativo. ¿Por qué se obtiene lo mismo que con 125?

[← Anterior](../desktop/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../cbridge/README.es.md)
