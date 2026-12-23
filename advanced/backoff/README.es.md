# 27 · Limitar la espera entre reintentos

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo evitamos que la espera se duplique indefinidamente?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/backoff
blood check
blood test backoff
blood run backoff.main
```

### Salida del programa

```text
retry 0 -> 50 ms
retry 1 -> 100 ms
retry 2 -> 200 ms
retry 3 -> 400 ms
retry 4 -> 400 ms
```

### Cómo funciona

El primer reintento tiene índice cero. La espera parte de 50 ms y se duplica hasta 400 ms. El corte limita el valor y el trabajo incluso en el reintento 500. La función calcula las demoras sin dormir el proceso.

### Pruébalo

Amplía el bucle a `0..6u64`. Predice las dos últimas demoras.

[← Anterior](../deadline/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../workers/README.es.md)
