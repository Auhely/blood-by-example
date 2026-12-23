# ¿100 ms es rápido o lento?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 03/20

Para este ejercicio consideramos rápida una respuesta que tarda menos de 100 ms. ¿Dónde cae exactamente 100?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run latency.main
blood test latency
```

### Salida del programa

```text
99 ms -> fast
100 ms -> slow
101 ms -> slow
```

### Cómo funciona

`classify` recibe un entero sin signo (`u64`). La expresión `if` devuelve una cadena. En 100, la condición `ms < 100` es falsa y el resultado es `"slow"`. El bucle `for` evalúa tres valores, uno por debajo del umbral, otro en el límite y otro por encima.

### Pruébalo

Sustituye `<` por `<=`. Predice qué prueba fallará y ejecútala. Vuelve a poner `<` para recuperar la regla original.

[← Anterior](../duration/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../hours/README.es.md)
