# 29 · Limitar ráfagas con un cubo de fichas

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Qué solicitud se rechaza si llegan tres a la vez?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/bucket
blood check
blood test bucket
blood run bucket.main
```

### Salida del programa

```text
t=0 allowed=true
t=0 allowed=true
t=0 allowed=false
t=1 allowed=true
```

### Cómo funciona

El cubo arranca con dos fichas y recupera una por segundo entero hasta llenarse. Cada solicitud aceptada gasta una. Una marca de tiempo atrasada se rechaza antes de tocar el estado. Un único llamador controla el cubo.

### Pruébalo

Agrega un cero después de la última marca de tiempo de la demo. Comprueba que retroceder el reloj no concede otra ficha.

[← Anterior](../workers/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../breaker/README.es.md)
