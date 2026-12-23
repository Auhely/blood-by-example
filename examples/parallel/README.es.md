# ¿Qué resultado va primero si necesitamos ambos?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 19/20

La lista de precios tarda 5 milisegundos simulados y el catálogo tarda 30. ¿Cuál aparece primero en el informe?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run parallel.main
blood test parallel
```

### Salida del programa

```text
catalog + prices
```

### Cómo funciona

`all` inicia ambas tareas y espera que las dos terminen con éxito. La tupla resultante sigue el orden de las expresiones. El catálogo ocupa el primer puesto aunque termine después. El planificador determinista y el reloj simulado permiten repetir el experimento.

### Pruébalo

Reduce la demora del catálogo de 30 a 1. ¿Cambia el orden del informe?

[← Anterior](../clock/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../replicas/README.es.md)
