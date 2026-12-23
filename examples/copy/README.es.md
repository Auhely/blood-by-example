# ¿Podemos conservar el borrador original?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 11/20

Al publicar, la función recibe la propiedad del borrador. También queremos leer una copia después. ¿Cuándo conviene guardarla?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run copy.main
blood test copy
```

### Salida del programa

```text
Published: First edition
Saved: First edition
```

### Cómo funciona

`publish(move draft)` transfiere la cadena a la función. Después de esa línea, quien hizo la llamada ya no puede usar `draft`. Antes de transferirla, `clone` le da a `saved` su propio valor. Aquí publicar solo crea una cadena.

### Pruébalo

Inserta `draft.push("!")` entre la copia y la llamada a `publish` en `main`. ¿En qué línea aparece la exclamación?

[← Anterior](../states/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../unread/README.es.md)
