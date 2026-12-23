# 24 · Inyectar un proveedor de existencias

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo probamos la última unidad sin una base de datos?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/injection
blood check
blood test injection
blood run injection.main
```

### Salida del programa

```text
Warehouse: true
Sold out: false
```

### Cómo funciona

Ambas capas implementan `Stock.available`. `can_ship` exige una cantidad positiva y suficientes existencias. Cambiar el proveedor permite probar la misma regla con dos inventarios.

### Pruébalo

Pide cuatro unidades al almacén. Compara el resultado con el del proveedor sin existencias.

[← Anterior](../auditlog/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../paging/README.es.md)
