# ¿Qué etiquetas están vacías?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 06/20

Alguien pegó una lista separada por comas con espacios sobrantes y dos comas seguidas. ¿Cuántas etiquetas sirven?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run labels.main
blood test labels
```

### Salida del programa

```text
3 labels
```

### Cómo funciona

`split` separa los campos y `trim` quita los espacios de los extremos. `continue` salta el incremento si el campo está vacío. Las repeticiones cuentan. Esta regla supone que las etiquetas no contienen comas. Para CSV con comillas conviene usar un lector de CSV.

### Pruébalo

Reemplaza la entrada por `"red,,red, "`. ¿Se cuenta la repetición?

[← Anterior](../retries/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../queue/README.es.md)
