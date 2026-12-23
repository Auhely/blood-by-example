# ¿Puedes entrar a la hora de cierre?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 04/20

Una tienda abre a las 9 y cierra a las 17. Decide cuáles de las cuatro visitas caen dentro del horario.

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run hours.main
blood test hours
```

### Salida del programa

```text
8h -> closed
9h -> open
16h -> open
17h -> closed
```

### Cómo funciona

`&&` exige que se cumplan ambas condiciones. La hora de apertura cumple `>= 9`, mientras que la hora de cierre falla en `< 17`. Así, dos turnos consecutivos pueden compartir un límite sin contar esa hora dos veces.

### Pruébalo

Prueba `[0u64, 10, 17, 23]` en `main`. Predice cuál será la única visita dentro del horario.

[← Anterior](../latency/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../retries/README.es.md)
