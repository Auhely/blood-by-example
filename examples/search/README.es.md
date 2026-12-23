# ¿Está libre el puesto cero o no hay cupo?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 13/20

Cada `true` indica que un puesto está ocupado. Los números empiezan en cero. ¿Qué podría devolver la función cuando se llenan todos los puestos?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run search.main
blood test search
```

### Salida del programa

```text
slot 0
```

### Cómo funciona

El bucle se detiene en el primer puesto libre y envuelve su índice en `.Some`. Si termina el recorrido, `.None` indica que no hubo coincidencias. `match` obliga a contemplar ambos casos y deja el cero disponible como índice.

### Pruébalo

Pon todos los valores de `main` en `true`. ¿Qué aparece en lugar de `slot 0`?

[← Anterior](../unread/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../quantities/README.es.md)
