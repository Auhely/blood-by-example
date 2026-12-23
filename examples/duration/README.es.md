# ¿Cuánto duran 125 segundos?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 02/20

Un reproductor necesita minutos y segundos restantes. ¿Qué debería mostrar para un audio de 125 segundos?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run duration.main
blood test duration
```

### Salida del programa

```text
2 min 5 s
```

### Cómo funciona

Los dos operandos son enteros. `seconds / 60` cuenta minutos completos y `seconds % 60` calcula el resto. La función devuelve ambos valores en una tupla. El patrón de `let` da nombre a cada posición.

### Pruébalo

Cambia `split_time(125)` por `split_time(120)`. ¿Qué parte queda en cero?

[← Anterior](../hello/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../latency/README.es.md)
