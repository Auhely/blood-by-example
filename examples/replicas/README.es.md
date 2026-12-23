# ¿Y si falla el servidor más rápido?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 20/20

El servidor principal falla a los 5 ms. El de respaldo responde bien a los 25 ms. ¿Informarías del fallo o esperarías al respaldo?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run replicas.main
blood test replicas
```

### Salida del programa

```text
Both OK:       race=primary  race_ok=primary
Fast failure:  race=error  race_ok=backup
Both failed:   race=error  race_ok=error
```

### Cómo funciona

`race` toma el primer resultado, incluso un error. `race_ok` espera el primer éxito. Si fallan todas las solicitudes, devuelve el primer error. Ambos cancelan el trabajo pendiente cuando tienen un resultado.

`provide` aporta un planificador determinista y un reloj simulado. Los tiempos son datos del ejercicio. Ninguna solicitud sale del equipo.

### Pruébalo

Añade una cuarta llamada a `compare` con `(true, false)` e imprime el resultado. Predice ambos valores y contrástalos con la prueba `fast success and slow failure`.

[← Anterior](../parallel/README.es.md) · [Índice](../../README.es.md) · [Propón una lección](../../CONTRIBUTING.md) · [Siguiente →](../../advanced/hotkey/README.es.md)
