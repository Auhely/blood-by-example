# 31 · Servir una petición HTTP local

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Podemos probar el servidor sin dejar un puerto abierto?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/healthcheck
blood pkg fetch --frozen
blood check
blood test healthcheck
blood run healthcheck.main
```

### Salida del programa

```text
HTTP/1.1 200 OK
```

### Cómo funciona

El sistema asigna un puerto local. El cliente integrado envía un GET y cierra su lado de escritura. El servidor lee hasta 4096 bytes, interpreta la cabecera y responde. La limpieza diferida cierra los sockets. El ejercicio depende de ese protocolo del cliente y atiende una sola petición.

### Pruébalo

Cambia GET por HEAD en `exchange`. La demo solo admite GET. Busca el estado 405.

[← Anterior](../breaker/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../restapi/README.es.md)
