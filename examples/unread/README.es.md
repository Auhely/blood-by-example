# ¿Cuántos mensajes marcamos como leídos?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 12/20

Después de reiniciar el contador, el buzón debe mostrar cero mensajes sin leer. ¿Podemos mostrar también cuántos marcamos como leídos?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run unread.main
blood test unread
```

### Salida del programa

```text
Cleared 12, remaining 0
```

### Cómo funciona

`mut` aparece en el parámetro y en la llamada. Permite que la función cambie el contador original. La función guarda el entero anterior antes de escribir cero y devuelve el valor guardado.

### Pruébalo

Empieza con `0u64` en lugar de `12u64`. Predice ambos números antes de ejecutar el programa.

[← Anterior](../copy/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../search/README.es.md)
