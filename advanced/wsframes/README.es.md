# 33 · Decodificar una trama WebSocket

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Cómo distinguimos una trama incompleta de otra demasiado grande?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/wsframes
blood pkg fetch --frozen
blood check
blood test wsframes
blood run wsframes.main
```

### Salida del programa

```text
need more bytes
payload bytes: 2
```

### Cómo funciona

El paquete HTTP crea una trama de texto de servidor sin máscara. El decodificador tiene un límite de 16 bytes de contenido y cuatro resultados posibles. Una cabecera parcial pide más datos. Una longitud excesiva se puede rechazar antes de recibir todo el contenido. Aquí solo estudiamos las tramas.

### Pruébalo

Reemplaza `b"hi"` por `b"hello"`. ¿Qué línea debería quedar igual?

[← Anterior](../restapi/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../inventory/README.es.md)
