# ¿Cuándo dejamos de reintentar?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 05/20

Tenemos cuatro resultados simulados. El tercer intento tiene éxito. ¿Cuenta el cuarto?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run retries.main
blood test retries
```

### Salida del programa

```text
Attempts: 3
```

### Cómo funciona

`count` empieza en cero y aumenta antes de comprobar el resultado. Así incluye el intento exitoso. `break` termina el bucle de inmediato. Una secuencia vacía devuelve cero porque el bucle nunca empieza.

### Pruébalo

Cambia el primer resultado de `main` a `true`. ¿Cuántos resultados quedan sin leer?

[← Anterior](../hours/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../labels/README.es.md)
