# 32 · Responder a una ruta REST con JSON

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Puede un parámetro de consulta cambiar el recurso seleccionado por la ruta?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/restapi
blood pkg fetch --frozen
blood check
blood test restapi
blood run restapi.main
```

### Salida del programa

```text
200 {"id":7,"name":"lamp"}
```

### Cómo funciona

`http.parse_head` indica el inicio del destino y la longitud de la ruta. Leer esos bytes excluye la consulta. El manejador en memoria devuelve estado y JSON para un recurso GET. Las pruebas distinguen entre ruta desconocida y método no admitido.

### Pruébalo

Pide `/items/8` en `main`. Predice el estado y el cuerpo antes de ejecutar.

[← Anterior](../healthcheck/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../wsframes/README.es.md)
