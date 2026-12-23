# 26 · Poner un límite de tiempo a una solicitud

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Qué pasa si una operación simulada supera los 100 ms?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/deadline
blood check
blood test deadline
blood run deadline.main
```

### Salida del programa

```text
0 ms -> ready
300 ms -> timeout
```

### Cómo funciona

`with_timeout` limita una espera cancelable. El manejador convierte `Timeout` en un estado y propaga otros fallos. La demo nativa usa `PoolTasks`. La prueba usa tiempo virtual y planificación determinista en la máquina virtual. Conserva el motor predeterminado para esa prueba.

### Pruébalo

Cambia la demora de 300 ms en `main` por cero. Ambas operaciones deberían terminar a tiempo.

[← Anterior](../paging/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../backoff/README.es.md)
