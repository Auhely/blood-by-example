# 21 · Crear una caché genérica de una entrada

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Un `false` guardado equivale a un fallo de caché?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/hotkey
blood check
blood test hotkey
blood run hotkey.main
```

### Salida del programa

```text
7 -> hit 42
8 -> miss
```

### Cómo funciona

`Cache<T>` guarda una clave y un valor. La restricción `Copy` permite que `lookup` devuelva el valor desde un préstamo compartido. Una clave presente produce `Some`, incluso si contiene `false`. Otra clave produce `None`.

### Pruébalo

Invierte las claves en `main`. Predice la primera línea y comprueba que la consulta conserva la entrada.

[← Anterior](../../examples/replicas/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../pipeline/README.es.md)
