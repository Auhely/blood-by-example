# ¿Ya llegó el paquete?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 10/20

A una entrega le quedan cero paradas, pero el conductor aún no la confirma. ¿Qué estado permite expresar esa diferencia?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run states.main
blood test states
```

### Salida del programa

```text
3 stops left
```

### Cómo funciona

Solo `InTransit` contiene el número de paradas. `match` lo extrae como `n` y trata las otras dos variantes por separado. Llegar a cero paradas y confirmar la entrega son sucesos distintos.

### Pruébalo

Sustituye `.InTransit(3)` por `.Delivered` en `main`. ¿Por qué esta variante no necesita argumentos?

[← Anterior](../tickets/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../copy/README.es.md)
