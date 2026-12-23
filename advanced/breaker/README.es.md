# 30 · Recuperar un circuito tras varios fallos

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Debería reanudarse el tráfico por un éxito tardío tras dos fallos?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/breaker
blood check
blood test breaker
blood run breaker.main
```

### Salida del programa

```text
Blocked: true
Recovered: true
```

### Cómo funciona

Dos fallos consecutivos abren el circuito. Los resultados tardíos lo dejan abierto. El llamador señala con `cooldown` el fin de la espera y ejecuta una prueba. Si funciona, el circuito se cierra. Si falla, vuelve a abrirse.

### Pruébalo

Pasa `false` a la prueba de recuperación en `main`. Observa el cambio de la segunda línea.

[← Anterior](../bucket/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../healthcheck/README.es.md)
