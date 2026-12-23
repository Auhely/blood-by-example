# 25 · Probar una propiedad de paginación

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo sabemos si hay suficientes páginas y no sobra ninguna?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/paging
blood check
blood test paging
blood run paging.main
```

### Salida del programa

```text
0 rows -> 0 pages
25 rows -> 1 pages
26 rows -> 2 pages
```

### Cómo funciona

`std.Tape` genera cantidades acotadas desde una semilla. La primera aserción comprueba que caben las filas de cada muestra. La segunda comprueba que quitar la última página dejaría filas fuera. Con cero páginas evitamos restar a cero. Otra prueba cubre los límites.

### Pruébalo

Sustituye 26 por 51 en `main` y ejecuta `blood test --seeds 32`. Los casos generados son una muestra.

[← Anterior](../injection/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../deadline/README.es.md)
