# ¿Una cantidad vacía equivale a cero?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 14/20

Un formulario acepta cantidades enteras sin signo. ¿Cómo le explicamos al usuario la diferencia entre dejar el campo en blanco y escribir una palabra?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run quantities.main
blood test quantities
```

### Salida del programa

```text
12 items
missing
invalid
```

### Cómo funciona

`quantity` quita los espacios de los extremos y señala `.Missing` si la cadena queda vacía. `?? fail .Invalid` agrupa los errores de conversión, incluido el desbordamiento. `explain` trata cada variante con `catch`. Un cero válido sigue la ruta de éxito.

### Pruébalo

Cambia `" 12 "` por `" 0 "`. Compara el resultado con el de la cadena en blanco.

[← Anterior](../search/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../percent/README.es.md)
