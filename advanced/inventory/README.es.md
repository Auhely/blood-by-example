# 34 · Consultar inventario en SQLite en memoria

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Tener tres productos implica que los tres están disponibles?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/inventory
blood pkg fetch --frozen
blood check
blood test inventory
blood run inventory.main
```

### Salida del programa

```text
In stock: 2
```

### Cómo funciona

`bsqlite` crea una base SQLite vacía en memoria. La condición SQL `qty > 0` elige las filas. Contarlas mide cuántas referencias tienen existencias. Sumar las cantidades mediría el número de unidades. El cierre diferido libera la base.

### Pruébalo

Cambia `(1, 0)` por `(1, 2)`. Ejecuta el programa y explica por qué la prueba original esperaba otra cantidad. Restaura los datos.

[← Anterior](../wsframes/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../redisclient/README.es.md)
