# ¿El plazo vence justo al llegar la hora?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 18/20

El reloj marca cero. Compara un plazo que acaba en cero con otro que acaba una unidad después.

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run clock.main
blood test clock
```

### Salida del programa

```text
0 -> expired
1 -> active
```

### Cómo funciona

`expired` solicita un reloj mediante `needs`. `provide` selecciona `Clock.Fixed`, que aquí devuelve cero. La comparación `>=` incluye la igualdad. Si repites la prueba mañana, obtendrás la misma respuesta.

### Pruébalo

Añade 2 como tercer plazo. ¿Qué dos plazos comparten estado?

[← Anterior](../readings/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../parallel/README.es.md)
