# ¿Por qué 202 alertas corresponden a 200 equipos?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 08/20

Registramos un aviso por cada equipo del 0 al 199. Los equipos 7 y 42 mandan otro. ¿Cuántas claves debería tener el mapa?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run devices.main
blood test devices
```

### Salida del programa

```text
202 events, 200 unique devices
```

### Cómo funciona

`Vec` conserva todos los avisos. El intervalo `0..200u64` excluye el 200. `count_devices` inserta cada identificador como clave en un `Map`. Al insertar el 7 otra vez se reemplaza su valor y la cantidad de claves se mantiene. El booleano indica que ya vimos el equipo.

### Pruébalo

Añade `events.push(200)` antes de llamar a `count_devices`. Deberías obtener 203 avisos y 201 equipos. Prueba a añadir el 200 una segunda vez.

[← Anterior](../queue/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../tickets/README.es.md)
