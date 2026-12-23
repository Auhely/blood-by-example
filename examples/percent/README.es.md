# ¿Qué pasa al llegar al 101 por ciento?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 15/20

Un indicador de progreso acepta valores entre 0 y 100, ambos incluidos. ¿Cómo validamos el límite sin cambiar el dato en silencio?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run percent.main
blood test percent
```

### Salida del programa

```text
0%
100%
out of range
```

### Cómo funciona

`Percent` restringe un `u64` con `where self <= 100`. El tipo base sin signo ya excluye los números negativos. `Percent.check` devuelve una opción. Solo la rama de éxito muestra el dato como porcentaje.

### Pruébalo

Sustituye 101 por 99 en `main`. ¿Qué rama se ejecutará para los tres valores?

[← Anterior](../quantities/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../pagesize/README.es.md)
