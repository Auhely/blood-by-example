# ¿Qué conserva una lectura al pasar por JSON?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 17/20

Un sensor envía su nombre y un valor sin signo. Predice el JSON y la línea que leerá una persona después de decodificarlo.

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run readings.main
blood test readings
```

### Salida del programa

```text
{"sensor":"room","value":23}
room = 23
```

### Cómo funciona

`@derive(std.Json)` genera soporte JSON para `Reading`. `encode` transforma la estructura en texto. `decode<Reading>` espera la misma forma. Un arreglo JSON válido falla aquí porque se espera un objeto.

### Pruébalo

Cambia `summary(data)` por `summary("[]")` en `main`. ¿Por qué solo cambia la segunda línea?

[← Anterior](../pagesize/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../clock/README.es.md)
