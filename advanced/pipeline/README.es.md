# 22 · Encadenar validación y cálculo de precios

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Qué ocurre con el cálculo si el pedido supera diez unidades?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/pipeline
blood check
blood test pipeline
blood run pipeline.main
```

### Salida del programa

```text
empty
20 credits
limit exceeded
```

### Cómo funciona

`validate` devuelve un `Result`. El `?` de `total` propaga cualquiera de los errores antes de multiplicar. `main` distingue una cesta vacía de un pedido excesivo.

### Pruébalo

Cambia el 4 de la entrada por 10. Comprueba si el máximo todavía cuesta 50 créditos.

[← Anterior](../hotkey/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../auditlog/README.es.md)
