# 40 · Verificar una regla contra la doble reserva

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Existe algún estado alcanzable en el que dos personas tengan el mismo asiento?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

```sh
cd advanced/modelcheck
blood check
blood test modelcheck
blood run modelcheck.main
```

### Salida del programa

```text
Guarded: 3 states
Unguarded: 4 states
```

### Cómo funciona

Dos bits codifican cuatro estados. Desde el asiento vacío, probamos reservar o liberar para cada persona en cada estado alcanzado. Paramos cuando no hay cambios o tras cuatro pasadas. El estado 3 indica una doble reserva. La prueba comprueba ese estado en ambos modelos. La conclusión solo cubre estas transiciones con dos personas.

### Pruébalo

Cambia `exclusive && state != 0` por `exclusive && state == 3`. Ejecuta el programa y la prueba. Busca dos pasos que lleven al estado prohibido y restaura la condición.

[← Anterior](../cbridge/README.es.md) · [Índice](../README.es.md) · [Contribuir](../../CONTRIBUTING.md)
