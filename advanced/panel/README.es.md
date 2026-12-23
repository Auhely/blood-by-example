# 36 · Dibujar un panel de terminal

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cuántas celdas llenas representan un 95 % en una barra de diez?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/panel
blood check
blood test panel
blood run panel.main
```

### Salida del programa

```text
CPU [##........] 20%
CPU [######....] 60%
CPU [#########.] 95%
```

### Cómo funciona

Cada celda representa diez puntos completos. La división entera descarta el resto y el número conserva el valor preciso. La demo dibuja tres muestras sintéticas como filas estáticas que también se pueden guardar en un registro.

### Pruébalo

Sustituye 95 por 100 y compara la última celda.

[← Anterior](../redisclient/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../desktop/README.es.md)
