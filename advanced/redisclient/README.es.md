# 35 · Inspeccionar una petición de Redis

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo ocupa catorce bytes una orden de cuatro letras?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/redisclient
blood pkg fetch --frozen
blood check
blood test redisclient
blood run redisclient.main
```

### Salida del programa

```text
PING request: 14 bytes
```

### Cómo funciona

La ejecución predeterminada codifica PING como un arreglo RESP. Los tamaños y finales de línea aportan diez bytes. Solo al indicar un puerto se activa el cliente real, que envía PING a la máquina local y cierra la conexión.

### Comprobación local opcional

Usa una instancia desechable de Redis en tu equipo. Desde esta carpeta, cambia 16379 por su puerto real. Una instancia disponible devuelve `PONG`.

```sh
blood run redisclient.main -- 16379
```

### Pruébalo

Cambia el argumento del codificador a `b"HELLO"` y ejecuta sin puerto. La trama crece un byte. Comprueba que la prueba detecta el cambio y restaura PING.

[← Anterior](../inventory/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../panel/README.es.md)
