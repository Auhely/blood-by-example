# ¿Qué trabajos quedan pendientes?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 07/20

Los trabajos tienen identificadores crecientes, pero la lista llega desordenada. Ya se completaron todos hasta el 5. ¿Cuáles quedan?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run queue.main
blood test queue
```

### Salida del programa

```text
job 7
job 9
```

### Cómo funciona

`Vec.new<u64>()` crea un vector vacío. `push` añade cada identificador aceptado al final. La comparación excluye el propio límite. El resultado respeta el orden de entrada aunque primero llegue un número mayor.

### Pruébalo

Usa `[9u64, 7, 4]` con el mismo límite. ¿Qué trabajo se imprime primero?

[← Anterior](../labels/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../devices/README.es.md)
