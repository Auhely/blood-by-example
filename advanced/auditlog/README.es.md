# 23 · Elegir cómo registrar eventos

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Puede el mismo evento verse en una ejecución y silenciarse en otra?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/auditlog
blood check
blood test auditlog
blood run auditlog.main
```

### Salida del programa

```text
[app] started
```

### Cómo funciona

`started` depende del servicio `Logger`. La capa `Console` añade un prefijo y `Silent` devuelve una cadena vacía. Escribir desde `main` permite probar el formato sin capturar la salida.

### Pruébalo

Usa `Silent` en `main`. Queda una línea en blanco porque la llamada aún escribe un salto de línea.

[← Anterior](../pipeline/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../injection/README.es.md)
