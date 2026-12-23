# 39 · Enlazar Blood con C

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo llama Blood a un símbolo definido en C?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/cbridge
blood check
blood test cbridge
blood run cbridge.main
```

### Salida del programa

```text
C returned 42
```

### Cómo funciona

El manifiesto declara [twice.c](twice.c) y el símbolo permitido. El servicio externo empareja `u32` con `uint32_t`. `provide` conecta la declaración con la función enlazada. Las pruebas cruzan la misma frontera. En este código el resultado se reduce a 32 bits sin signo.

### Pruébalo

Pasa 9 en `main` sin tocar las pruebas. Predice el valor devuelto por C.

[← Anterior](../wasmcalc/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../modelcheck/README.es.md)
