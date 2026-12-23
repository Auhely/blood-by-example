# ¿Cómo probamos un archivo sin tocar el disco?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 16/20

Una aplicación lee de un archivo el tamaño de página. ¿Qué debería pasar antes de crear el archivo y después de escribir un número válido?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run pagesize.main
blood test pagesize
```

### Salida del programa

```text
Before: 10
After: 30
```

### Cómo funciona

`needs` declara que `setting` usa un sistema de archivos. `provide` aporta uno en memoria. El primer `??` usa una cadena vacía si falla la lectura. El segundo elige 10 si falla la conversión. Cada prueba empieza con un sistema de archivos nuevo.

### Pruébalo

Escribe `"oops"` en `main` en lugar del número. ¿Cuál de los dos valores de respaldo determina el resultado final?

[← Anterior](../percent/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../readings/README.es.md)
