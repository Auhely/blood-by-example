# 28 · Procesar un lote con un grupo de trabajadores

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Puede variar el orden de ejecución y mantenerse el orden de salida?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/workers
blood check
blood test workers
blood run workers.main
```

### Salida del programa

```text
100
4
70
```

### Cómo funciona

`PoolTasks` aporta los trabajadores. `par_map` limita cada valor por separado y conserva las posiciones originales. El entorno decide cómo repartir el trabajo. El lote pequeño ilustra la regla sin medir rendimiento.

### Pruébalo

Prueba `[70u64, 4, 200]`. ¿En qué posición aparece el valor limitado?

[← Anterior](../backoff/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../bucket/README.es.md)
